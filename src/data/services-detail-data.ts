import { SOCIAL_AND_ADS_SERVICES } from "./services/social-and-ads";
import { SEARCH_BRAND_WEB_SERVICES } from "./services/search-brand-web";
import type { ServiceDetailPageData } from "./services/types";

export type {
  ServiceDetailPageData,
  ServiceDetailSectionItem,
  ServiceExtraSection,
} from "./services/types";

export const SERVICE_DETAIL_PAGES: Record<string, ServiceDetailPageData> = {
  ...SOCIAL_AND_ADS_SERVICES,
  ...SEARCH_BRAND_WEB_SERVICES,
};

export const SERVICE_SLUGS = Object.keys(SERVICE_DETAIL_PAGES);
