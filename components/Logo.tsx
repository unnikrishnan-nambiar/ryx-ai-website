import Image from 'next/image';
import white from '@/public/brand/ryxai-white.svg';
import black from '@/public/brand/ryxai-black.svg';

type LogoProps = {
  className?: string;
  tone?: 'dark' | 'light';
};

// The "ryx ai" wordmark from the official logo pack. `dark` is the black
// wordmark for light backgrounds; `light` is the white one for the footer.
export default function Logo({ className = '', tone = 'dark' }: LogoProps) {
  return <Image src={tone === 'dark' ? black : white} alt="ryx ai" className={className} priority />;
}
