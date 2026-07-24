export const FallbackComponent = (props) => {
  return <div {...props} />;
};

export function TextComponent({ children, className }) {
  return children;
}
