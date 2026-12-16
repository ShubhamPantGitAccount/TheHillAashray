export const PHONE_DISPLAY = '+91 98765 43210';

export const WHATSAPP_NUMBER = '919876543210';

export const INSTAGRAM_URL = 'https://instagram.com/thehillaashray';

export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const AVAILABILITY_MESSAGE =
  "Hello! I'd like to check availability for your stay in Nainital.";

export type GalleryCategory = 'hill-aashray' | 'nivas' | 'views';

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  tall?: boolean;
}

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: 'https://images.pexels.com/photos/32126841/pexels-photo-32126841.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Mountain views and terraced slopes near the stay',
    category: 'views',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/19737829/pexels-photo-19737829.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Cozy bedroom with a large bed and mountain view at The Hill Aashray',
    category: 'hill-aashray',
  },
  {
    src: 'https://images.pexels.com/photos/9579901/pexels-photo-9579901.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Private terrace with a fire pit and panoramic views at The Nivas',
    category: 'nivas',
  },
  {
    src: 'https://images.pexels.com/photos/15826985/pexels-photo-15826985.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Sunrise over misty Himalayan ridges',
    category: 'views',
  },
  {
    src: 'https://images.pexels.com/photos/30070551/pexels-photo-30070551.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Warm wooden cabin bedroom with a scenic window at The Hill Aashray',
    category: 'hill-aashray',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/5187147/pexels-photo-5187147.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Bonfire and sit-out chairs on the lawn at The Nivas',
    category: 'nivas',
  },
  {
    src: 'https://images.pexels.com/photos/34265169/pexels-photo-34265169.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Terraced fields and mountains around a Himalayan village',
    category: 'views',
  },
  {
    src: 'https://images.pexels.com/photos/7746937/pexels-photo-7746937.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Bright bedroom with a mountain-facing window at The Hill Aashray',
    category: 'hill-aashray',
  },
  {
    src: 'https://images.pexels.com/photos/5283702/pexels-photo-5283702.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Evening bonfire against the mountains at The Nivas',
    category: 'nivas',
    tall: true,
  },
  {
    src: 'https://images.pexels.com/photos/10944911/pexels-photo-10944911.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Guests around a warm bonfire in the Himalayan foothills',
    category: 'nivas',
  },
  {
    src: 'https://images.pexels.com/photos/6130369/pexels-photo-6130369.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Misty green hills at sunrise near the property',
    category: 'views',
  },
  {
    src: 'https://images.pexels.com/photos/31790464/pexels-photo-31790464.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Rustic wooden interiors with a comfortable bed at The Hill Aashray',
    category: 'hill-aashray',
  },
];
