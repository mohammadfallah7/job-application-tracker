"use client";

import { Button } from "@/components/ui";
import Image from "next/image";
import { useState } from "react";

type Tab = "organize" | "hired" | "boards";

export const HeroImages = () => {
  const [activeTab, setActiveTab] = useState<Tab>("organize");

  return (
    <section className="border-t py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button
              className="cursor-pointer"
              variant={activeTab === "organize" ? "default" : "outline"}
              onClick={() => setActiveTab("organize")}
            >
              Organize Applications
            </Button>
            <Button
              className="cursor-pointer"
              variant={activeTab === "hired" ? "default" : "outline"}
              onClick={() => setActiveTab("hired")}
            >
              Get Hired
            </Button>
            <Button
              className="cursor-pointer"
              variant={activeTab === "boards" ? "default" : "outline"}
              onClick={() => setActiveTab("boards")}
            >
              Manage Boards
            </Button>
          </div>

          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border shadow-xl">
            <Image
              src="/hero1.png"
              alt="Organize Applications Image"
              width={1200}
              height={800}
              className={activeTab !== "organize" ? "hidden" : ""}
              priority
            />
            <Image
              src="/hero2.png"
              alt="Get Hired Image"
              width={1200}
              height={800}
              className={activeTab !== "hired" ? "hidden" : ""}
            />
            <Image
              src="/hero3.png"
              alt="Manage Boards Image"
              width={1200}
              height={800}
              className={activeTab !== "boards" ? "hidden" : ""}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
