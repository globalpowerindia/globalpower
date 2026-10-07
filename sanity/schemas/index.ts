import { visitStoreSchema } from "./objects/visitStore";
import { siteContentSchema } from "./siteContent";
import { mediaItemSchema } from "./objects/mediaItem";
import { showcasePanelSchema } from "./objects/showcasePanel";
import { highlightItemSchema } from "./objects/highlightItem";
import { heroSchema } from "./objects/hero";
import { categoryCardSchema } from "./objects/categoryCard";
import { productCardSchema } from "./objects/productCard";
import { productCategorySchema } from "./objects/productCategory";
import { reviewSchema } from "./objects/review";
import { newsArticleSchema } from "./objects/newsArticle";
import { aboutRangeSchema } from "./objects/aboutRange";
import { iconBulletSchema } from "./objects/iconBullet";
import { contactMethodSchema } from "./objects/contactMethod";
import { partnerCardSchema } from "./objects/partnerCard";
import { dealerStepSchema } from "./objects/dealerStep";
import { footerPromiseSchema } from "./objects/footerPromise";
import { footerLinkSchema } from "./objects/footerLink";

export const schemaTypes = [
  // Document
  siteContentSchema,
  visitStoreSchema,
  // Objects
  mediaItemSchema,
  showcasePanelSchema,
  highlightItemSchema,
  heroSchema,
  categoryCardSchema,
  productCardSchema,
  productCategorySchema,
  reviewSchema,
  newsArticleSchema,
  aboutRangeSchema,
  iconBulletSchema,
  contactMethodSchema,
  partnerCardSchema,
  dealerStepSchema,
  footerPromiseSchema,
  footerLinkSchema,
];
