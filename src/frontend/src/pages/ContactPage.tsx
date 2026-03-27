import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useSubmitInquiry } from "../hooks/useQueries";

interface InquiryFormData {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  destination: string;
  numberOfTravelers: string;
  preferredMonth: string;
  message: string;
}

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<InquiryFormData>();

  const [selectedDestination, setSelectedDestination] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  const submitInquiryMutation = useSubmitInquiry();

  const onSubmit = async (data: InquiryFormData) => {
    try {
      await submitInquiryMutation.mutateAsync({
        fullName: data.fullName,
        emailAddress: data.emailAddress,
        phoneNumber: data.phoneNumber,
        destination: selectedDestination,
        numberOfTravelers: BigInt(Number.parseInt(data.numberOfTravelers)),
        preferredMonth: selectedMonth,
        message: data.message,
      });

      toast.success("Inquiry submitted successfully!", {
        description: "Our team will get in touch with you shortly.",
      });

      reset();
      setSelectedDestination("");
      setSelectedMonth("");
    } catch (_error) {
      toast.error("Failed to submit inquiry", {
        description: "Please try again or contact us directly.",
      });
    }
  };

  const destinations = [
    "Char Dham Yatra",
    "Varanasi",
    "Tirupati",
    "Shirdi",
    "Kerala",
    "Kashmir",
    "Rajasthan",
    "Goa",
    "Sri Lanka",
    "Nepal",
    "Malaysia",
    "Thailand",
    "Dubai",
    "Other",
  ];

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-brand-orange/10 via-brand-coral/5 to-background py-16 md:py-20">
        <div className="container px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Plan Your Next Journey with Us
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Have questions or want a customized travel plan? Fill out the
            inquiry form and our team will get in touch with you shortly.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-20">
        <div className="container px-4">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="border-brand-orange/20 bg-gradient-to-br from-brand-orange/5 to-brand-coral/5">
                <CardHeader>
                  <CardTitle className="text-2xl">Get in Touch</CardTitle>
                  <CardDescription>
                    We're here to help plan your perfect journey
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange/10">
                      <Phone className="h-5 w-5 text-brand-orange" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        Phone / WhatsApp
                      </p>
                      <p className="text-sm text-muted-foreground">
                        +91 9299858560
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange/10">
                      <Mail className="h-5 w-5 text-brand-orange" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a
                        href="mailto:ssvttvtz@gmail.com"
                        className="text-sm text-brand-orange hover:underline"
                      >
                        ssvttvtz@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange/10">
                      <MapPin className="h-5 w-5 text-brand-orange" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-sm text-muted-foreground">
                        Sivajipalem, Visakhapatnam,
                        <br />
                        Andhra Pradesh – 530017
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-brand-coral/20 bg-brand-coral/5">
                <CardContent className="p-6">
                  <p className="text-center text-sm font-medium text-foreground">
                    📞 We also assist NRIs planning trips for family in India
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Inquiry Form */}
            <Card>
              <CardHeader>
                <CardTitle>Inquiry Form</CardTitle>
                <CardDescription>
                  Fill in your details and we'll get back to you soon
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      placeholder="Enter your full name"
                      {...register("fullName", {
                        required: "Full name is required",
                      })}
                    />
                    {errors.fullName && (
                      <p className="text-sm text-destructive">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">
                      Phone / WhatsApp Number{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phoneNumber"
                      type="tel"
                      placeholder="+91 9299858560"
                      {...register("phoneNumber", {
                        required: "Phone number is required",
                      })}
                    />
                    {errors.phoneNumber && (
                      <p className="text-sm text-destructive">
                        {errors.phoneNumber.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emailAddress">
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="emailAddress"
                      type="email"
                      placeholder="your.email@example.com"
                      {...register("emailAddress", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                    />
                    {errors.emailAddress && (
                      <p className="text-sm text-destructive">
                        {errors.emailAddress.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="destination">
                      Destination Interested In{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={selectedDestination}
                      onValueChange={(value) => {
                        setSelectedDestination(value);
                        setValue("destination", value);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a destination" />
                      </SelectTrigger>
                      <SelectContent>
                        {destinations.map((dest) => (
                          <SelectItem key={dest} value={dest}>
                            {dest}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {!selectedDestination && errors.destination && (
                      <p className="text-sm text-destructive">
                        Destination is required
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="numberOfTravelers">
                      Number of Travelers{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="numberOfTravelers"
                      type="number"
                      min="1"
                      placeholder="e.g., 4"
                      {...register("numberOfTravelers", {
                        required: "Number of travelers is required",
                        min: { value: 1, message: "Must be at least 1" },
                      })}
                    />
                    {errors.numberOfTravelers && (
                      <p className="text-sm text-destructive">
                        {errors.numberOfTravelers.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="preferredMonth">
                      Preferred Travel Month{" "}
                      <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={selectedMonth}
                      onValueChange={(value) => {
                        setSelectedMonth(value);
                        setValue("preferredMonth", value);
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a month" />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month) => (
                          <SelectItem key={month} value={month}>
                            {month}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {!selectedMonth && errors.preferredMonth && (
                      <p className="text-sm text-destructive">
                        Preferred month is required
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      Message / Special Requirements
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your travel preferences, special requirements, or any questions..."
                      rows={4}
                      {...register("message")}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-brand-orange text-white hover:bg-brand-coral"
                    disabled={submitInquiryMutation.isPending}
                  >
                    {submitInquiryMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Submit Inquiry"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
