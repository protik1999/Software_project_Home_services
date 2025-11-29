"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Search, Star, MoreVertical } from "lucide-react"

export default function ProvidersPage() {
  const providers = [
    {
      id: 1,
      name: "Alex R.",
      service: "Plumbing",
      rating: 4.8,
      reviews: 123,
      bookings: 234,
      earnings: "$5,678",
      status: "verified",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
    },
    {
      id: 2,
      name: "Sarah L.",
      service: "Electrical",
      rating: 4.9,
      reviews: 98,
      bookings: 212,
      earnings: "$6,234",
      status: "verified",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: 3,
      name: "Mike J.",
      service: "Cleaning",
      rating: 4.7,
      reviews: 156,
      bookings: 289,
      earnings: "$7,456",
      status: "verified",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
    {
      id: 4,
      name: "Jessica T.",
      service: "Painting",
      rating: 4.5,
      reviews: 42,
      bookings: 85,
      earnings: "$2,341",
      status: "pending",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
    },
  ]

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Providers</h1>
          <p className="text-muted-foreground">Manage service providers and verification</p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search providers by name or service..." className="pl-10" />
      </div>

      {/* Providers Table */}
      <Card>
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold">Provider</th>
                  <th className="text-left py-3 px-4 font-semibold">Service</th>
                  <th className="text-left py-3 px-4 font-semibold">Rating</th>
                  <th className="text-left py-3 px-4 font-semibold">Bookings</th>
                  <th className="text-left py-3 px-4 font-semibold">Earnings</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((provider) => (
                  <tr key={provider.id} className="border-b border-border hover:bg-secondary/50 transition">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={provider.image || "/placeholder.svg"} />
                          <AvatarFallback>{provider.name[0]}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{provider.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">{provider.service}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{provider.rating}</span>
                        <span className="text-muted-foreground">({provider.reviews})</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">{provider.bookings}</td>
                    <td className="py-3 px-4 font-medium">{provider.earnings}</td>
                    <td className="py-3 px-4">
                      <Badge
                        className={
                          provider.status === "verified"
                            ? "bg-green-100 text-green-800 border-0"
                            : "bg-yellow-100 text-yellow-800 border-0"
                        }
                      >
                        {provider.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="ghost">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
