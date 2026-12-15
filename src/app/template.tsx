// Unlike the layout, a template is re-created on every navigation, so each page fades in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="anim-fade">{children}</div>;
}
