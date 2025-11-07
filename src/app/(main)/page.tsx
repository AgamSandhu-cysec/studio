import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Droplets, UtensilsCrossed, Home as HomeIcon, HeartPulse, PlusCircle } from "lucide-react";
import { Chatbot } from "@/components/chatbot";
import Link from "next/link";

const services = [
  { name: "Water", icon: Droplets, description: "Access to clean drinking water.", href: "#" },
  { name: "Food", icon: UtensilsCrossed, description: "Find local food banks and kitchens.", href: "#" },
  { name: "Shelter", icon: HomeIcon, description: "Locate emergency shelters.", href: "#" },
  { name: "Medical", icon: HeartPulse, description: "Get medical assistance.", href: "#" },
  { name: "Other", icon: PlusCircle, description: "Other essential resources.", href: "#" },
];

export default function HomePage() {
  return (
    <div className="animate-in fade-in-0 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Welcome to CareConnect</h1>
        <p className="mt-2 text-lg text-muted-foreground">How can we help you today?</p>
      </div>
      <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {services.map((service) => (
          <Link href={service.href} key={service.name} className="group">
            <Card className="h-full hover:shadow-lg transition-shadow duration-300 hover:border-primary/50 transform hover:-translate-y-1">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium font-headline">{service.name}</CardTitle>
                <service.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      <Chatbot />
    </div>
  );
}
