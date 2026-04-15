// =====================================================
// LOGO ICON — SVG логотип вставлен инлайн
// Нужно именно так, потому что SVG содержит <pattern>
// с base64 изображением повара — через <img src> не рендерится
// =====================================================
export function LogoIcon({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 82 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
    >
      <rect width="82" height="82" fill="url(#logo_pattern)" />
      <defs>
        <pattern id="logo_pattern" patternContentUnits="objectBoundingBox" width="1" height="1">
          <use xlinkHref="#logo_image" transform="scale(0.002)" />
        </pattern>
        <image
          id="logo_image"
          width="500"
          height="500"
          preserveAspectRatio="none"
          xlinkHref="/assets/icons/logo.svg#logo_img_data"
        />
      </defs>
    </svg>
  )
}
