import { business } from "../data/business.mjs";
import { serviceAreaCities } from "../data/service-areas";
import { services } from "../data/site";

export function GET() {
  const serviceLinks = services
    .map(
      (service) =>
        `- [${service.title}](${business.url}/services/${service.slug}/): ${service.summary}`,
    )
    .join("\n");
  const areaLinks = serviceAreaCities
    .map(
      (area) =>
        `- [${area.city} electrician](${business.url}/service-areas/${area.slug}/): ${area.focus}`,
    )
    .join("\n");

  const body = `# ${business.name}

> ${business.name} provides electrical service for homes and businesses across California's Coachella Valley. Call or text ${business.phoneDisplay}.

${business.name} plans and performs EV charger installations, panel and service upgrades, residential and commercial electrical work, inspections, troubleshooting and repairs, smart-home wiring, Lutron lighting controls, and electrical design coordination.

## Primary pages

- [Home](${business.url}/): Overview, project proof, reviews, and service-area coverage.
- [Electrical services](${business.url}/services/): Complete service directory.
- [Service areas](${business.url}/service-areas/): Coachella Valley coverage, city by city.
- [EV charger installation cost and planner](${business.url}/guides/ev-charger-installation-cost/): How site access, routing, and capacity affect the written estimate.
- [Compare electrical estimates](${business.url}/guides/electrical-estimates/): Equipment, routing, permit fees, and exclusions.
- [Projects](${business.url}/projects/): Selected completed electrical work.
- [Process](${business.url}/process/): Discovery, coordination, installation, and verification.
- [Contact](${business.url}/contact/): Request a quote or call ${business.name}.

## Services

${serviceLinks}

## Service areas

${areaLinks}

## Business facts

- Business name: ${business.name}
- Phone: ${business.phoneDisplay}
- Region served: Coachella Valley, California
- Communities served: ${serviceAreaCities.map((area) => area.city).join(", ")}
- Website: ${business.url}/

For permits, availability, pricing, scheduling, and property-specific recommendations, contact ${business.name} directly. This website does not publish a street address, business hours, or guaranteed emergency availability.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
