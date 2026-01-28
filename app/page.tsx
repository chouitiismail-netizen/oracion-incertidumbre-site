import HomeClient from '../components/HomeClient';
import JsonLd from '../components/JsonLd';
import { getSpiritualPages } from '../lib/content';
import { generateWebSiteSchema, generateOrganizationSchema } from '../lib/schema';

export default function HomePage() {
  const allPages = getSpiritualPages();

  return (
    <>
      <JsonLd data={[generateWebSiteSchema(), generateOrganizationSchema()]} />
      <HomeClient allPages={allPages} />
    </>
  );
}
