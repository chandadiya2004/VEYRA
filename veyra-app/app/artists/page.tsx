"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, CheckCircle2, MapPin, ShieldCheck, Star } from "lucide-react";
import { AppShell } from "@/components/layout";
import {
  Badge,
  Button,
  Input,
  Modal,
  SampleDataBanner,
  Select,
} from "@/components/shared";
import { PageMotion } from "@/components/ui";
import { SAMPLE_ARTISTS } from "@/data/mock-data";
import { formatCurrency } from "@/lib/utils";
import type { MakeupArtist } from "@/types";

export default function ArtistsPage() {
  const [selectedArtist, setSelectedArtist] = useState<MakeupArtist | null>(null);
  const [bookingService, setBookingService] = useState("");
  const [bookingDate, setBookingDate] = useState("2027-01-04");
  const [bookingTime, setBookingTime] = useState("15:00");
  const [bookingConfirmed, setBookingConfirmed] = useState<string | null>(null);
  const [locationFilter, setLocationFilter] = useState("all");

  const filteredArtists = SAMPLE_ARTISTS.filter((artist) =>
    locationFilter === "all"
      ? true
      : artist.location.toLowerCase().includes(locationFilter.toLowerCase()),
  );

  const openArtist = (artist: MakeupArtist) => {
    setSelectedArtist(artist);
    setBookingService(artist.services[0]?.name ?? "");
    setBookingConfirmed(null);
  };

  const confirmBooking = () => {
    if (!selectedArtist || !bookingService) return;
    setBookingConfirmed(
      `Preview booking request noted for ${selectedArtist.name} — ${bookingService} on ${bookingDate} at ${bookingTime}. No payment was charged.`,
    );
  };

  return (
    <AppShell
      eyebrow="Module 02 · Marketplace"
      title="Professional Artists"
      actions={
        <div className="w-48">
          <Select
            aria-label="Filter by city"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            options={[
              { value: "all", label: "All Cities" },
              { value: "mumbai", label: "Mumbai" },
              { value: "bengaluru", label: "Bengaluru" },
            ]}
          />
        </div>
      }
    >
      <PageMotion className="space-y-8 pb-10">
        <SampleDataBanner message="Marketplace preview: Artist profiles and booking requests run locally. Explicit confirmation is required before any booking or payment action." />

        <div className="grid gap-7 lg:grid-cols-3">
          {filteredArtists.map((artist) => (
            <article
              key={artist.id}
              className="flex flex-col justify-between border border-champagne bg-alabaster transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(33,23,25,0.08)]"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-espresso">
                  <Image
                    src={artist.portfolioImages[0]}
                    alt={`${artist.name} portfolio`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 32vw"
                    className="object-cover object-top"
                  />
                  {artist.verified && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-espresso/85 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
                      <ShieldCheck className="h-3 w-3 text-rose-light" />
                      Verified
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-3xl font-medium text-espresso">
                        {artist.name}
                      </h2>
                      <p className="text-xs uppercase tracking-[0.14em] text-burgundy">
                        {artist.specialty}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-rose-veil px-2 py-1 text-xs font-medium text-espresso">
                      <Star className="h-3 w-3 fill-burgundy text-burgundy" />
                      {artist.rating}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-umber">
                    {artist.bio}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-champagne pt-4 text-xs text-charcoal">
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-rose" strokeWidth={1.5} />
                      {artist.location} · {artist.experienceYears} yrs exp
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-rose" strokeWidth={1.5} />
                      {artist.availability} ({artist.reviewCount} reviews)
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-champagne bg-champagne-soft/45 px-6 py-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-umber">
                    Starting from
                  </p>
                  <p className="font-display text-2xl font-medium text-espresso">
                    {formatCurrency(artist.startingPrice)}
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => openArtist(artist)}
                >
                  View &amp; Book
                </Button>
              </div>
            </article>
          ))}
        </div>
      </PageMotion>

      {/* Artist Profile & Booking Modal */}
      <Modal
        open={Boolean(selectedArtist)}
        onClose={() => setSelectedArtist(null)}
        title={selectedArtist?.name ?? "Artist"}
        description={
          selectedArtist
            ? `${selectedArtist.specialty} · ${selectedArtist.location}`
            : undefined
        }
        size="lg"
        footer={
          selectedArtist && (
            <>
              <Button variant="ghost" onClick={() => setSelectedArtist(null)}>
                Close
              </Button>
              <Button variant="burgundy" onClick={confirmBooking}>
                Confirm Preview Booking Request
              </Button>
            </>
          )
        }
      >
        {selectedArtist && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              {selectedArtist.portfolioImages.map((img, i) => (
                <div key={img} className="relative aspect-[4/3] overflow-hidden bg-champagne">
                  <Image
                    src={img}
                    alt={`${selectedArtist.name} look ${i + 1}`}
                    fill
                    sizes="320px"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>

            <div>
              <p className="label-caps mb-3 text-burgundy">Services &amp; Pricing</p>
              <div className="divide-y divide-champagne border border-champagne">
                {selectedArtist.services.map((srv) => (
                  <label
                    key={srv.name}
                    className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm hover:bg-champagne-soft/50"
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="booking-service"
                        checked={bookingService === srv.name}
                        onChange={() => setBookingService(srv.name)}
                        className="accent-burgundy"
                      />
                      <span className="font-medium text-espresso">{srv.name}</span>
                      <Badge variant="beige">{srv.duration}</Badge>
                    </span>
                    <span className="font-medium text-burgundy">
                      {formatCurrency(srv.price)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Preferred Date"
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
              />
              <Input
                label="Preferred Time"
                type="time"
                value={bookingTime}
                onChange={(e) => setBookingTime(e.target.value)}
              />
            </div>

            {bookingConfirmed && (
              <div
                role="status"
                className="flex items-start gap-2.5 border-l-2 border-sage bg-sage-soft px-4 py-3 text-xs text-sage"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{bookingConfirmed}</span>
              </div>
            )}
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
