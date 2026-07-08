import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, XCircle } from "lucide-react";


// const EMAILJS_SERVICE_ID = "service_owl1ssn";
// const EMAILJS_TEMPLATE_ID = "template_ttadbk1";
// const EMAILJS_PUBLIC_KEY = "nOFvW4eOelay0s5fC";

// 1) Go to https://api.imgbb.com/  -> "Get API Key" (free, no credit card)
// 2) Paste that key below. Without it, picture upload will not work.
const IMGBB_API_KEY = "5036e5cb86a0ab2bbb8f32dd39bdaed6";

const EXTRA_CATEGORY_PRICE_PKR = 10000;


const FALLBACK_RATES = {
  PKR: 1,
  GBP: 0.0029,
  USD: 0.0036,
  EUR: 0.0033,
  AED: 0.0132,
  SAR: 0.0135,
  CAD: 0.0049,
  AUD: 0.0055,
};

const SYMBOLS = {
  PKR: "PKR",
  GBP: "£",
  USD: "$",
  EUR: "€",
  AED: "AED",
  SAR: "SAR",
  CAD: "CA$",
  AUD: "A$",
  INR: "₹",
  JPY: "¥",
};

// ipwho.is returns country_code (e.g. "PK"), not currency directly — map it ourselves
const COUNTRY_TO_CURRENCY = {
  PK: "PKR",
  GB: "GBP",
  US: "USD",
  CA: "CAD",
  AU: "AUD",
  AE: "AED",
  SA: "SAR",
  IN: "INR",
  JP: "JPY",
  DE: "EUR",
  FR: "EUR",
  IT: "EUR",
  ES: "EUR",
  IE: "EUR",
  NL: "EUR",
  PT: "EUR",
  BE: "EUR",
  AT: "EUR",
  FI: "EUR",
  GR: "EUR",
};

function formatPrice(pkrAmount, currencyCode, rates) {
  const symbol = SYMBOLS[currencyCode] || currencyCode;
  if (currencyCode === "PKR" || !rates) {
    return `${pkrAmount.toLocaleString()} PKR`;
  }
  const rate = rates[currencyCode];
  if (!rate) return `${pkrAmount.toLocaleString()} PKR`;
  const converted = Math.round(pkrAmount * rate);
  return `${symbol}${converted.toLocaleString()}`;
}

const plans = [
  {
    name: "Standard",
    duration: "Quotation within 1-2 weeks",
    price: 20000,
    featured: false,
    features: [
      { text: "1-2 products in same category", included: true },
      { text: "Basic supplier list", included: true },
      { text: "Normal negotiation support", included: true },
      { text: "1 revision round", included: true },
      { text: "Sample arrangement guidance", included: false },
      { text: "Factory direct contacts (if available)", included: false },
      { text: "Deep price negotiation (best possible rate)", included: false },
    ],
  },
  {
    name: "Urgent",
    duration: "Quotation within 1 week",
    price: 25000,
    featured: true,
    features: [
      { text: "2-4 products in same category", included: true },
      { text: "Verified suppliers", included: true },
      { text: "Priority 24/7 support", included: true },
      { text: "Unlimited minor revisions", included: true },
      { text: "Sample arrangement guidance", included: true },
      { text: "Factory direct contacts (if available)", included: false },
      { text: "Deep price negotiation (best possible rate)", included: false },
    ],
  },
  {
    name: "Premium",
    duration: "Quotation within 2-3 days",
    price: 40000,
    featured: false,
    features: [
      { text: "6-8 products in same category", included: true },
      { text: "Top-tier verified suppliers", included: true },
      { text: "Priority 24/7 support", included: true },
      { text: "Unlimited minor revisions", included: true },
      { text: "Sample coordination + follow-up", included: true },
      { text: "Factory direct contacts (if available)", included: true },
      { text: "Deep price negotiation (best possible rate)", included: true },
    ],
  },
];

const Plans = () => {
  const [currency, setCurrency] = useState("PKR");
  const [rates, setRates] = useState(null);
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    address: "",
    productName: "",
    productCategory: "",
    targetPrice: "",
    quantity: "",
    extraCategory: false,
    extraCategoryDetails: "",
  });
  const [productPicture, setProductPicture] = useState(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const openForm = (plan) => {
    setSelectedPlan(plan);
    setForm({
      name: "",
      email: "",
      whatsapp: "",
      address: "",
      productName: "",
      productCategory: "",
      targetPrice: "",
      quantity: "",
      extraCategory: false,
      extraCategoryDetails: "",
    });
    setProductPicture(null);
    setSent(false);
    setSending(false);
    setError("");
  };

  const closeForm = () => setSelectedPlan(null);

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handlePictureChange = (e) => {
    const file = e.target.files?.[0];
    setProductPicture(file || null);
  };

  const toggleExtraCategory = (e) =>
    setForm((prev) => ({ ...prev, extraCategory: e.target.checked }));

  const totalPkr = selectedPlan
    ? selectedPlan.price + (form.extraCategory ? EXTRA_CATEGORY_PRICE_PKR : 0)
    : 0;

  // Convert file to a plain base64 string (no "data:image/...;base64," prefix)
  // because ImgBB's upload API expects raw base64 in the "image" field.
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result;
        const base64 = typeof result === "string" ? result.split(",")[1] : "";
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // Uploads the image to ImgBB and returns a real, public https:// URL.
  // This is what actually fixes the "image not showing in email" problem —
  // Gmail/Outlook render a normal <img src="https://..."> reliably, but they
  // often strip or fail to render huge inline base64 data URIs.
  const uploadImageAndGetUrl = async (file) => {
    if (!IMGBB_API_KEY || IMGBB_API_KEY === "YOUR_IMGBB_API_KEY_HERE") {
      throw new Error(
        "ImgBB API key is not set. Please add your free API key to the IMGBB_API_KEY variable."
      );
    }

    const base64 = await fileToBase64(file);

    const formData = new FormData();
    formData.append("image", base64);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
      {
        method: "POST",
        body: formData,
      }
    );

    const json = await res.json();

    if (!json.success) {
      throw new Error("Image upload failed. Please check your ImgBB API key.");
    }

    // json.data.url = direct public link to the image, perfect for <img src="">
    return json.data.url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setSending(true);
    setError("");

    try {
      const totalLabel = loading ? "" : formatPrice(totalPkr, currency, rates);
      const basePriceLabel = loading ? "" : formatPrice(selectedPlan.price, currency, rates);

      const templateParams = {
        plan_name: selectedPlan.name,
        plan_price: basePriceLabel,
        name: form.name,
        email: form.email,
        whatsapp: form.whatsapp,
        address: form.address,
        product_name: form.productName,
        product_category: form.productCategory,
        target_price: form.targetPrice,
        quantity: form.quantity,
        extra_category: form.extraCategory
          ? `Yes - ${form.extraCategoryDetails || "(no details given)"}`
          : "No",
        total_price: totalLabel,
        picture_url: "",
        picture_note: "No image was attached",
      };

      if (productPicture) {
        // Upload first, THEN send the email with the resulting URL.
        // This variable name (picture_url) must match {{picture_url}} in the
        // EmailJS template exactly, or the image will never show up.
        const uploadedUrl = await uploadImageAndGetUrl(productPicture);
        templateParams.picture_url = uploadedUrl;
        templateParams.picture_note = "";
      }

      const response = await fetch("https://globixsourcing3.vercel.app/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(templateParams),
      });

      const data = await response.json();
      if (!data.success) throw new Error(data.message || "Failed to send");

      setSent(true);
    } catch (err) {
      setError(
        err?.message ||
          "Failed to send the email. Please check your EmailJS Service ID, Template ID, and Public Key."
      );
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    async function detectAndConvert() {
      try {
        // 1. Detect visitor's country + currency from their IP (free, no key needed)
        const geoRes = await fetch("https://ipwho.is/");
        const geo = await geoRes.json();

        let detectedCurrency = "PKR";
        if (geo && geo.success !== false) {
          detectedCurrency = COUNTRY_TO_CURRENCY[geo.country_code] || "PKR";
          if (!cancelled) setCountry(geo.country);
        }

        // 2. Get live exchange rates based from PKR (free, no key needed)
        const rateRes = await fetch("https://open.er-api.com/v6/latest/PKR");
        const rateData = await rateRes.json();
        const liveRates = rateData?.rates || FALLBACK_RATES;

        if (!cancelled) {
          setCurrency(detectedCurrency);
          setRates(liveRates);
        }
      } catch (err) {
        // If either API fails, fall back to PKR with static rates
        if (!cancelled) {
          setCurrency("PKR");
          setRates(FALLBACK_RATES);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    detectAndConvert();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">Our Plans</h1>
        <p className="mt-3 text-muted-foreground">
          Choose a plan that fits your timeline and budget
        </p>
        {!loading && currency !== "PKR" && (
          <p className="mt-1 text-xs text-muted-foreground/70">
            Prices shown in {currency}{country ? ` (detected: ${country})` : ""}, converted from PKR at today's rate
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`relative flex flex-col justify-between transition-transform hover:-translate-y-2 hover:shadow-xl ${
              plan.featured
                ? "border-2 border-primary shadow-lg scale-105"
                : "border border-border"
            }`}
          >
            {plan.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                Most Popular
              </span>
            )}

            <CardHeader className="text-center pb-2">
              <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
              <p className="text-sm text-muted-foreground mt-2">
                {plan.duration}
              </p>
            </CardHeader>

            <CardContent className="flex flex-col items-center flex-1 justify-between">
              <div className="my-6 text-center">
                <span className="text-4xl font-extrabold">
                  {loading ? "..." : formatPrice(plan.price, currency, rates)}
                </span>
              </div>

              <ul className="space-y-3 text-sm mb-6 w-full">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    {feature.included ? (
                      <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                    )}
                    <span
                      className={
                        feature.included
                          ? "text-foreground"
                          : "text-muted-foreground/60 line-through"
                      }
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className="w-full"
                variant={plan.featured ? "default" : "outline"}
                onClick={() => openForm(plan)}
              >
                Choose {plan.name}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedPlan} onOpenChange={(open) => !open && closeForm()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>
              {selectedPlan ? `${selectedPlan.name} Plan — Order Request` : "Order Request"}
            </DialogTitle>
            <DialogDescription>
              {selectedPlan &&
                `${selectedPlan.duration} • Total: ${loading ? "" : formatPrice(totalPkr, currency, rates)}`}
            </DialogDescription>
          </DialogHeader>

          {sent ? (
            <div className="py-6 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto" />
              <p className="text-sm text-muted-foreground">
                Your request has been sent successfully. We will contact you soon.
              </p>
              <Button variant="outline" onClick={closeForm} className="w-full">
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
              <div className="space-y-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange("email")}
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="whatsapp">WhatsApp Number</Label>
                <Input
                  id="whatsapp"
                  required
                  value={form.whatsapp}
                  onChange={handleChange("whatsapp")}
                  placeholder="03XX-XXXXXXX"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  required
                  value={form.address}
                  onChange={handleChange("address")}
                  placeholder="Your address"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="productName">Product Name</Label>
                <Input
                  id="productName"
                  required
                  value={form.productName}
                  onChange={handleChange("productName")}
                  placeholder="e.g. wireless earbuds"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="productCategory">Product Category</Label>
                <Input
                  id="productCategory"
                  required
                  value={form.productCategory}
                  onChange={handleChange("productCategory")}
                  placeholder="e.g. electronics"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="productPicture">Product Picture</Label>
                <Input
                  id="productPicture"
                  type="file"
                  accept="image/*"
                  onChange={handlePictureChange}
                />
                {productPicture && (
                  <p className="text-xs text-muted-foreground">
                    Selected: {productPicture.name} (After uploading, the image will appear in the email as an embedded image.)
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="targetPrice">Target Price</Label>
                  <Input
                    id="targetPrice"
                    required
                    value={form.targetPrice}
                    onChange={handleChange("targetPrice")}
                    placeholder="e.g. 500 PKR/unit"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    required
                    value={form.quantity}
                    onChange={handleChange("quantity")}
                    placeholder="e.g. 100"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-lg border border-border p-3">
                <label className="flex items-start gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-0.5"
                    checked={form.extraCategory}
                    onChange={toggleExtraCategory}
                  />
                  <span>
                    Add a different product category{" "}
                    <span className="font-semibold">
                      (+{loading ? "PKR 10,000" : formatPrice(EXTRA_CATEGORY_PRICE_PKR, currency, rates)})
                    </span>
                  </span>
                </label>

                {form.extraCategory && (
                  <Input
                    value={form.extraCategoryDetails}
                    onChange={handleChange("extraCategoryDetails")}
                    placeholder="e.g. footwear, cosmetics"
                    className="mt-1"
                  />
                )}
              </div>

              <div className="text-sm font-semibold text-right">
                Total: {loading ? "..." : formatPrice(totalPkr, currency, rates)}
              </div>

              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}

              <Button type="submit" className="w-full" disabled={sending}>
                {sending ? "Sending..." : "Send via Email"}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Plans;
