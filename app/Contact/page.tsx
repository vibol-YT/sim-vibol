"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { motion } from "framer-motion"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FaUser, FaEnvelope, FaPhone, FaCommentDots } from "react-icons/fa"

export default function ContactForm() {
  return (
    <motion.div 
    initial = {{opacity: 0}}
    animate = {{
      opacity: 1,
      transition: {delay : 0.4, duration: 1.6, ease: "easeIn"}
    }}

    className="max-w-xl mx-auto p-4 mt-10 xl:mt-0 ">
      <Card className="rounded-2xl shadow-md bg-black/10 backdrop-blur border border-white/20">
        <CardHeader>
          <CardTitle className="text-2xl text-center text-white/60">
            Contact Me
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form className="space-y-5">
            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  className="pl-10 bg-white/20"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="example@gmail.com"
                  className="pl-10 bg-white/20"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+855 12 345 678"
                  className="pl-10 bg-white/20"
                />
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <div className="relative">
                <FaCommentDots className="absolute left-3 top-3 text-gray-600" />
                <Textarea
                  id="message"
                  placeholder="Write your message here..."
                  rows={5}
                  className="pl-10 bg-white/20 "
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full hover:text-white/90 cursor-pointer hover:bg-cyan-400 transition-all duration-300">
              Submit
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
