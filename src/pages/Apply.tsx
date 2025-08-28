import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, CheckCircle, Send } from "lucide-react";

interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  internshipSelected: string;
  paymentMethod: string;
}

const Apply = () => {
  const [formData, setFormData] = useState<ApplicationForm>({
    fullName: "",
    email: "",
    phone: "",
    internshipSelected: "",
    paymentMethod: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const internships = [
    { value: "ai-web-dev", label: "AI Web Development" },
    { value: "python-ai", label: "Python with AI" },
    { value: "ai-automation", label: "AI Automations" },
    { value: "fullstack-ai", label: "Full Stack with AI" }
  ];

  const paymentMethods = [
    { value: "gpay", label: "Google Pay" },
    { value: "phonepe", label: "PhonePe" },
    { value: "upi", label: "UPI" }
  ];

  const handleInputChange = (field: keyof ApplicationForm, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.fullName || !formData.email || !formData.phone || !formData.internshipSelected || !formData.paymentMethod) {
      toast({
        title: "Please fill all fields",
        description: "All fields are required to submit your application.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('internship_applications')
        .insert([{
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          internship_selected: formData.internshipSelected,
          payment_method: formData.paymentMethod
        }]);

      if (error) {
        throw error;
      }

      setIsSubmitted(true);
      toast({
        title: "Application submitted successfully!",
        description: "We will contact you with further details soon.",
      });
    } catch (error) {
      console.error('Error submitting application:', error);
      toast({
        title: "Submission failed",
        description: "Please try again later or contact support.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Application Submitted Successfully!
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Thank you for applying to our internship program. We have received your application and will contact you with further details soon.
          </p>
          <div className="bg-muted rounded-lg p-6 mb-8">
            <h2 className="font-semibold text-foreground mb-4">What happens next?</h2>
            <ul className="text-left space-y-2">
              <li className="flex items-center text-muted-foreground">
                <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                Our team will review your application within 48 hours
              </li>
              <li className="flex items-center text-muted-foreground">
                <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                You'll receive an email with program details and next steps
              </li>
              <li className="flex items-center text-muted-foreground">
                <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                Schedule a brief interview call with our team
              </li>
            </ul>
          </div>
          <Button 
            onClick={() => window.location.href = '/'}
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
          >
            Return to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-primary to-secondary text-white">
            Internship Application
          </Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Apply for AI Internship Program
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Take the first step towards your AI career. Fill out the application form below to join our next cohort.
          </p>
        </div>

        {/* Application Form */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-2xl text-foreground">Application Form</CardTitle>
            <CardDescription>
              Please provide your details and select your preferred program and payment method.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
              </div>

              {/* Program Selection */}
              <div className="space-y-2">
                <Label htmlFor="internship">Select Internship Program *</Label>
                <Select onValueChange={(value) => handleInputChange('internshipSelected', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your preferred internship program" />
                  </SelectTrigger>
                  <SelectContent>
                    {internships.map((internship) => (
                      <SelectItem key={internship.value} value={internship.value}>
                        {internship.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label htmlFor="payment">Preferred Payment Method *</Label>
                <Select onValueChange={(value) => handleInputChange('paymentMethod', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map((method) => (
                      <SelectItem key={method.value} value={method.value}>
                        {method.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Note about payment */}
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> Payment details and processing will be handled after your application is reviewed. 
                  We will contact you with payment instructions and program fees if your application is accepted.
                </p>
              </div>

              {/* Submit Button */}
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 py-6 text-lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Submit Application
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-border">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">48h</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Quick Response</h3>
              <p className="text-sm text-muted-foreground">
                We review applications within 48 hours and get back to you quickly.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">💯</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">No Hidden Fees</h3>
              <p className="text-sm text-muted-foreground">
                Transparent pricing with no hidden costs. Payment details shared after approval.
              </p>
            </CardContent>
          </Card>

          <Card className="border-border">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">🎓</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Certified Program</h3>
              <p className="text-sm text-muted-foreground">
                Industry-recognized certification upon successful completion.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Apply;