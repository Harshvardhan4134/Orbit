import { Layout } from "@/components/Layout";
import { useProfile, useUpdateProfile } from "@/hooks/use-profile";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProfileSchema, type InsertProfile } from "@shared/schema";
import { OrbitAvatar } from "@/components/OrbitAvatar";

export default function Profile() {
  const { user } = useAuth();
  const { data: profile } = useProfile();
  const updateProfile = useUpdateProfile();

  const form = useForm<Omit<InsertProfile, "userId">>({
    resolver: zodResolver(insertProfileSchema.omit({ userId: true })),
    defaultValues: {
      businessDescription: "",
      targetAudience: "",
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        businessDescription: profile.businessDescription || "",
        targetAudience: profile.targetAudience || "",
      });
    }
  }, [profile, form]);

  const onSubmit = (data: Omit<InsertProfile, "userId">) => {
    updateProfile.mutate(data);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Settings & Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your account and business configuration.</p>
        </div>

        <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-border shadow-sm">
          <div className="relative">
             {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-20 h-20 rounded-full" />
             ) : (
                <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-2xl">
                  {user?.firstName?.[0]}
                </div>
             )}
          </div>
          <div>
            <h2 className="text-xl font-bold">{user?.firstName} {user?.lastName}</h2>
            <p className="text-muted-foreground">{user?.email}</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <OrbitAvatar size="sm" />
              <div>
                <CardTitle>Business Context</CardTitle>
                <CardDescription>Orbit uses this information to personalize recommendations.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="businessDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What does your business do?</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="e.g. We help small businesses automate their accounting..." 
                          className="min-h-[100px] rounded-xl"
                          {...field} 
                          value={field.value || ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="targetAudience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Who is your target audience?</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g. CTOs at Series A startups" 
                          className="rounded-xl h-12"
                          {...field} 
                          value={field.value || ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" disabled={updateProfile.isPending}>
                  {updateProfile.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
