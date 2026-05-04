const SUPABASE_IMAGE_BASE =
  'https://ciilwxtjbgddidwyhnue.supabase.co/storage/v1/object/public/ruixing_web/company';

export const ruixingCompanyImages = {
  factoryHero: `${SUPABASE_IMAGE_BASE}/img-3914.webp`,
  factoryExterior: `${SUPABASE_IMAGE_BASE}/img-1353.webp`,
  officeBuilding: `${SUPABASE_IMAGE_BASE}/img-1355.webp`,
  factoryGate: `${SUPABASE_IMAGE_BASE}/img-1365.webp`,
  coilWorkshop: `${SUPABASE_IMAGE_BASE}/img-3884.webp`,
  warehouse: `${SUPABASE_IMAGE_BASE}/img-3897.webp`,
  pipeWorkshop: `${SUPABASE_IMAGE_BASE}/img-3903.webp`,
  coilLine: `${SUPABASE_IMAGE_BASE}/img-3911.webp`,
  contactBackground: `${SUPABASE_IMAGE_BASE}/img-3913.webp`,
} as const;

export const ruixingFacilityGallery = [
  {
    src: ruixingCompanyImages.factoryExterior,
    alt: 'Ruixing stainless steel factory exterior',
    label: 'Factory exterior',
  },
  {
    src: ruixingCompanyImages.coilWorkshop,
    alt: 'Stainless steel coils inside the Ruixing workshop',
    label: 'Coil workshop',
  },
  {
    src: ruixingCompanyImages.pipeWorkshop,
    alt: 'Stainless steel pipe production area inside Ruixing workshop',
    label: 'Pipe workshop',
  },
  {
    src: ruixingCompanyImages.warehouse,
    alt: 'Stainless steel pipe and material warehouse inside Ruixing factory',
    label: 'Warehouse',
  },
] as const;

export const ruixingHomeFacilityGallery = [
  ...ruixingFacilityGallery,
  {
    src: ruixingCompanyImages.coilLine,
    alt: 'Stainless steel coil processing line inside Ruixing factory',
    label: 'Processing line',
  },
] as const;
