import "./Container.css";

export function Container({ children, narrow = false }) {
  return (
    <div className={narrow ? "container container--narrow" : "container"}>
      {children}
    </div>
  );
}
