import { useState } from "react";

export default function Tilt3D({ as: Component = "div", max = 5, className = "", children, ...props }) {
  const [transform, setTransform] = useState("");
  function move(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(900px) rotateX(${-y * max}deg) rotateY(${x * max}deg)`);
  }
  return (
    <Component
      {...props}
      className={className}
      style={{ ...(props.style || {}), transform }}
      onMouseMove={move}
      onMouseLeave={() => setTransform("")}
    >
      {children}
    </Component>
  );
}
