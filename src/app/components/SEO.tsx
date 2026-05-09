import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  type?: string;
  image?: string;
  url?: string;
}

export function SEO({
  title = 'Revolve - Bar And Kitchen | Best Restaurant in Dharamshala, Himachal Pradesh',
  description = 'Experience the finest bar and kitchen in Dharamshala. Revolve offers exceptional cuisine, handcrafted cocktails, and vibrant ambiance in the scenic hills of Himachal Pradesh.',
  type = 'restaurant',
  image = 'https://images.unsplash.com/photo-1643757343278-5d50309dfa44?w=1200&h=630&fit=crop',
  url = 'https://revolvedharamshala.com'
}: SEOProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "name": "Revolve - Bar And Kitchen",
    "description": description,
    "image": image,
    "url": url,
    "telephone": "+911892123456",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Near Dharamshala",
      "addressLocality": "Dharamshala",
      "addressRegion": "Himachal Pradesh",
      "postalCode": "176057",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "32.1916348",
      "longitude": "76.3507062"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
        "opens": "12:00",
        "closes": "23:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Friday", "Saturday", "Sunday"],
        "opens": "12:00",
        "closes": "00:00"
      }
    ],
    "servesCuisine": ["Multi-Cuisine", "Indian", "Continental", "Bar & Grill"],
    "acceptsReservations": "true",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "523"
    }
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
}
