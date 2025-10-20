interface LogoProps {
  width?: number;
  height?: number;
}

export default function Logo({ width = 100, height = 100 }: LogoProps) {
  return (
    <img
      src="/assets/img/logo_logistica.png"
      alt="Logo Logística"
      width={width}
      height={height}
      style={{ display: 'block' }}
    />
  );
}