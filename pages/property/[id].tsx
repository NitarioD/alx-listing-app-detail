"use client";
import { useRouter } from "next/router";
import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import PropertyDetail from "@/components/property/PropertyDetail";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;

  // Find the property by name (or you can use id depending on your data)
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property) return <p>Property not found</p>;

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Top section: Property details and booking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Property details */}
        <div className="lg:col-span-2">
          <PropertyDetail property={property} />
        </div>

        {/* Right: Booking Section */}
        <div className="lg:col-span-1">
          <BookingSection price={property.price} />
        </div>
      </div>

      {/* Reviews Section */}
      <ReviewSection reviews={property.reviews} />
    </div>
  );
}
