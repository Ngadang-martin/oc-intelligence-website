type IconProps = {
  name: string;
  className?: string;
  fill?: boolean;
  style?: React.CSSProperties;
};

export default function Icon({ name, className = "", fill = false, style }: IconProps) {
  return (
    <span
      aria-hidden
      className={`icon${fill ? " icon-fill" : ""} ${className}`}
      style={style}
    >
      {name}
    </span>
  );
}
