import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/* ============================================================================
 * 1. Phosphor-Style UI & Trust Icons (User-Provided Vector Paths)
 * ============================================================================ */

export function MenuSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128ZM40,76H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24ZM216,180H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z" />
    </svg>
  );
}

export function UserSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z" />
    </svg>
  );
}

export function PackageBoxSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z" />
    </svg>
  );
}

export function HeartOutlineSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z" />
    </svg>
  );
}

export function ShoppingCartSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z" />
    </svg>
  );
}

export function SearchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
    </svg>
  );
}

export function PencilEditSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z" />
    </svg>
  );
}

export function ChevronLeftSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z" />
    </svg>
  );
}

export function ChevronRightSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z" />
    </svg>
  );
}

export function ChevronDownSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z" />
    </svg>
  );
}

export function CloseSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z" />
    </svg>
  );
}

export function SealCheckSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M228.75,100.05c-3.52-3.67-7.15-7.46-8.34-10.33-1.06-2.56-1.14-7.83-1.21-12.47-.15-10-.34-22.44-9.18-31.27s-21.27-9-31.27-9.18c-4.64-.07-9.91-.15-12.47-1.21-2.87-1.19-6.66-4.82-10.33-8.34C148.87,20.46,140.05,12,128,12s-20.87,8.46-27.95,15.25c-3.67,3.52-7.46,7.15-10.33,8.34-2.56,1.06-7.83,1.14-12.47,1.21C67.25,37,54.81,37.14,46,46S37,67.25,36.8,77.25c-.07,4.64-.15,9.91-1.21,12.47-1.19,2.87-4.82,6.66-8.34,10.33C20.46,107.13,12,116,12,128S20.46,148.87,27.25,156c3.52,3.67,7.15,7.46,8.34,10.33,1.06,2.56,1.14,7.83,1.21,12.47.15,10,.34,22.44,9.18,31.27s21.27,9,31.27,9.18c4.64.07,9.91.15,12.47,1.21,2.87,1.19,6.66,4.82,10.33,8.34C107.13,235.54,116,244,128,244s20.87-8.46,27.95-15.25c3.67-3.52,7.46-7.15,10.33-8.34,2.56-1.06,7.83-1.14,12.47-1.21,10-.15,22.44-.34,31.27-9.18s9-21.27,9.18-31.27c.07-4.64.15-9.91,1.21-12.47,1.19-2.87,4.82-6.66,8.34-10.33C235.54,148.87,244,140.05,244,128S235.54,107.13,228.75,100.05Zm-17.32,39.29c-4.82,5-10.28,10.72-13.19,17.76-2.82,6.8-2.93,14.16-3,21.29-.08,5.36-.19,12.71-2.15,14.66s-9.3,2.07-14.66,2.15c-7.13.11-14.49.22-21.29,3-7,2.91-12.73,8.37-17.76,13.19C135.78,214.84,130.4,220,128,220s-7.78-5.16-11.34-8.57c-5-4.82-10.72-10.28-17.76-13.19-6.8-2.82-14.16-2.93-21.29-3-5.36-.08-12.71-.19-14.66-2.15s-2.07-9.3-2.15-14.66c-.11-7.13-.22-14.49-3-21.29-2.91-7-8.37-12.73-13.19-17.76C41.16,135.78,36,130.4,36,128s5.16-7.78,8.57-11.34c4.82-5,10.28-10.72,13.19-17.76,2.82-6.8,2.93-14.16,3-21.29C60.88,72.25,61,64.9,63,63s9.3-2.07,14.66-2.15c7.13-.11,14.49-.22,21.29-3,7-2.91,12.73-8.37,17.76-13.19C120.22,41.16,125.6,36,128,36s7.78,5.16,11.34,8.57c5,4.82,10.72,10.28,17.76,13.19,6.8,2.82,14.16,2.93,21.29,3,5.36.08,12.71.19,14.66,2.15s2.07,9.3,2.15,14.66c.11,7.13.22,14.49,3,21.29,2.91,7,8.37,12.73,13.19,17.76,3.41,3.56,8.57,8.94,8.57,11.34S214.84,135.78,211.43,139.34ZM176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51Z" />
    </svg>
  );
}

export function DeliveryTruckSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z" />
    </svg>
  );
}

export function HandshakeSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M253.88,108.11l-25.53-51a20,20,0,0,0-26.83-9L178.34,59.7,131.7,44.58a12.14,12.14,0,0,0-7.4,0L77.66,59.7,54.48,48.11a20,20,0,0,0-26.83,9L2.12,108.11a20,20,0,0,0,9,26.83l26.67,13.34,51.18,37.41A12.15,12.15,0,0,0,93,187.62l62,16a12.27,12.27,0,0,0,3,.38,12,12,0,0,0,8.48-3.52l52.62-52.62,25.83-12.92a20,20,0,0,0,8.95-26.83Zm-58.12,29.15-27.52-26a12,12,0,0,0-16.76.26c-9.66,9.74-25.06,16.81-40.81,9.55l38.19-37h22.72l25.81,51.63ZM47.32,71.37,60.59,78l-22,43.9-13.27-6.63Zm107,107.3L101.23,165l-42-30.66L85.17,82.5,128,68.61l1.69.55L90,107.68l-.13.12a20,20,0,0,0,3.4,31c20.95,13.39,46,12.07,66.33-2.73l19.2,18.15Zm63-56.77-22-43.9,13.27-6.63,21.95,43.9ZM118.55,219a12,12,0,0,1-14.62,8.62l-26.6-6.87a12,12,0,0,1-4.08-1.93L48.92,201a12,12,0,0,1,14.16-19.37l22.47,16.42,24.38,6.29A12,12,0,0,1,118.55,219Z" />
    </svg>
  );
}

export function HeadsetSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M204.73,51.85A108.07,108.07,0,0,0,20,128v56a28,28,0,0,0,28,28H64a28,28,0,0,0,28-28V144a28,28,0,0,0-28-28H44.84A84.05,84.05,0,0,1,128,44h.64a83.7,83.7,0,0,1,82.52,72H192a28,28,0,0,0-28,28v40a28,28,0,0,0,28,28h19.6A20,20,0,0,1,192,228H136a12,12,0,0,0,0,24h56a44.05,44.05,0,0,0,44-44V128A107.34,107.34,0,0,0,204.73,51.85ZM64,140a4,4,0,0,1,4,4v40a4,4,0,0,1-4,4H48a4,4,0,0,1-4-4V140Zm124,44V144a4,4,0,0,1,4-4h20v48H192A4,4,0,0,1,188,184Z" />
    </svg>
  );
}

export function PhoneSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z" />
    </svg>
  );
}

export function MailEnvelopeSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z" />
    </svg>
  );
}

export function WhatsAppSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
    </svg>
  );
}

/* ============================================================================
 * 2. Bespoke Woodworking Tool Line-Art Blueprint SVGs (User-Provided)
 * ============================================================================ */

export function MalletSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" {...props}>
      <path d="M18 28h28l4-6H22l-4 6Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M22 28v6h20v-6" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M38 34v30" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M34 64h8" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function TimberPlankSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 140 48" fill="none" aria-hidden="true" {...props}>
      <path d="M8 10h124v28H8z" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <path
        d="M20 18c18 4 36-4 54 0s36-4 48 2"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M18 28c20 3 40-5 58-1s34-3 46 2"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path d="M8 24h124" stroke="currentColor" strokeWidth="0.55" opacity="0.35" />
    </svg>
  );
}

export function HandSawSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 100 56" fill="none" aria-hidden="true" {...props}>
      <path d="M12 18h18v20H12z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M30 22h52l6 6-6 6H30" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path
        d="M38 34l4 6M46 34l4 6M54 34l4 6M62 34l4 6M70 34l4 6"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WoodChiselSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 40 90" fill="none" aria-hidden="true" {...props}>
      <path d="M16 8h8v34H16z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M14 42h12l4 30H10l4-30Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M12 78h16" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function HandPlaneSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 110 48" fill="none" aria-hidden="true" {...props}>
      <path d="M10 30h90v10H10z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M22 18h42l8 12H14l8-12Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M48 18v12" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M18 40h74" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function CarpenterSquareSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 90 90" fill="none" aria-hidden="true" {...props}>
      <path d="M18 18h16v56H18z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M18 58h56v16H18z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M40 26h4M40 34h4M40 42h4M40 50h4" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M42 64v4M50 64v4M58 64v4" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

export function WoodClampSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 70 90" fill="none" aria-hidden="true" {...props}>
      <path d="M22 12h26v10H22z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M28 22v40" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M42 22v40" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M18 62h34v10H18z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M35 72v10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="35" cy="84" r="3.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function WoodRaspSketchSvg(props: IconProps) {
  return (
    <svg viewBox="0 0 36 72" fill="none" aria-hidden="true" {...props}>
      <path d="M10 10h16l-2 8H12l-2-8Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M14 18v40l4 8 4-8V18" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M14 28h8M14 36h8M14 44h8M14 52h8" stroke="currentColor" strokeWidth="0.85" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
 * 3. Self-Contained Payment & Bank Vector Badges (Zero External Hotlinking)
 * ============================================================================ */

export function VisaBadgeSvg({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 24" fill="none" role="img" aria-label="Visa" className={className}>
      <rect x="0.5" y="0.5" width="63" height="23" rx="4.5" fill="#FFFFFF" stroke="#E2DCD0" />
      <text
        x="32"
        y="16.2"
        textAnchor="middle"
        fill="#1A1F71"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="12.5"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="0.5"
      >
        VISA
      </text>
    </svg>
  );
}

export function MastercardBadgeSvg({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 24" fill="none" role="img" aria-label="Mastercard" className={className}>
      <rect x="0.5" y="0.5" width="63" height="23" rx="4.5" fill="#FFFFFF" stroke="#E2DCD0" />
      <circle cx="26.5" cy="12" r="6.5" fill="#EB001B" />
      <circle cx="37.5" cy="12" r="6.5" fill="#F79E1B" />
      <path
        d="M32 7.05A6.48 6.48 0 0 0 29.55 12c0 1.98.9 3.76 2.45 4.95A6.48 6.48 0 0 0 34.45 12c0-1.98-.9-3.76-2.45-4.95Z"
        fill="#FF5F00"
      />
    </svg>
  );
}

export function RupayBadgeSvg({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 68 24" fill="none" role="img" aria-label="RuPay" className={className}>
      <rect x="0.5" y="0.5" width="67" height="23" rx="4.5" fill="#FFFFFF" stroke="#E2DCD0" />
      <text
        x="28"
        y="15.8"
        textAnchor="middle"
        fill="#1D356A"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="10.5"
        fontWeight="800"
        fontStyle="italic"
      >
        RuPay
      </text>
      <path d="M51 7.5L56.5 12L51 16.5L53 12L51 7.5Z" fill="#F26522" />
      <path d="M54.5 7.5L60 12L54.5 16.5L56.5 12L54.5 7.5Z" fill="#138808" />
    </svg>
  );
}

export function NetBankingBadgeSvg({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 86 24" fill="none" role="img" aria-label="Net Banking" className={className}>
      <rect x="0.5" y="0.5" width="85" height="23" rx="4.5" fill="#FFFFFF" stroke="#E2DCD0" />
      <path d="M10 10.5L16 7L22 10.5H10Z" fill="#244237" />
      <path d="M11.5 11.5H13V15.5H11.5V11.5ZM15.25 11.5H16.75V15.5H15.25V11.5ZM19 11.5H20.5V15.5H19V11.5Z" fill="#244237" />
      <path d="M9.5 16.2H22.5V17.4H9.5V16.2Z" fill="#9A7B4F" />
      <text
        x="53"
        y="15"
        textAnchor="middle"
        fill="#1A1D1B"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="8.8"
        fontWeight="700"
      >
        NetBanking
      </text>
    </svg>
  );
}

export function UpiBadgeSvg({ className = 'h-6 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 24" fill="none" role="img" aria-label="UPI" className={className}>
      <rect x="0.5" y="0.5" width="55" height="23" rx="4.5" fill="#FFFFFF" stroke="#E2DCD0" />
      <text
        x="23"
        y="15.8"
        textAnchor="middle"
        fill="#3B3F42"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="10.5"
        fontWeight="800"
        fontStyle="italic"
      >
        UPI
      </text>
      <path d="M39 7.5L44 12L39 16.5L40.8 12L39 7.5Z" fill="#F37021" />
      <path d="M42.2 7.5L47.2 12L42.2 16.5L44 12L42.2 7.5Z" fill="#098041" />
    </svg>
  );
}
