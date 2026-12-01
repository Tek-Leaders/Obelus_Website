/**
 * A browser-style frame around a product screen. The screens inside are
 * drawn in HTML/CSS from the real OBELUS UI (same page names, columns and
 * labels), so they stay sharp at every size and can be read on a phone,
 * which a scaled-down screenshot cannot.
 */
export default function AppWindow({ title, children }) {
  return (
    <figure className="aw">
      <div className="aw-bar" aria-hidden="true">
        <span className="aw-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="aw-title">{title}</span>
      </div>
      <div className="aw-body">{children}</div>
    </figure>
  );
}
