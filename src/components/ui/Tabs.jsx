import { useState } from "react";
import React from "react";

export function Tabs({ defaultValue, children }) {
  const [active, setActive] = useState(defaultValue);

  return (
    <div className="w-full">
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return null;

        if (child.type.displayName === "TabsList") {
          return React.cloneElement(child, { active, setActive });
        }
        if (child.type.displayName === "TabsContent" && child.props.value === active) {
          return child;
        }
        return null;
      })}
    </div>
  );
}

export function TabsList({ children, active, setActive }) {
  return (
    <div className="flex gap-2 mb-4 border-b">
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return null;
        return React.cloneElement(child, { active, setActive });
      })}
    </div>
  );
}
TabsList.displayName = "TabsList";

export function TabsTrigger({ value, children, active, setActive }) {
  const isActive = value === active;
  return (
    <button
      onClick={() => setActive(value)}
      className={`px-4 py-2 font-medium border-b-2 ${
        isActive
          ? "border-blue-500 text-blue-600 cursor-pointer"
          : "border-transparent text-gray-600 cursor-pointer"
      }`}
    >
      {children}
    </button>
  );
}
TabsTrigger.displayName = "TabsTrigger";

// export function TabsContent({value, children }) { //value is not used that why commented out and rewrite it down without valuei
//   return <div>{children}</div>;
// }

export function TabsContent({children }) {
  return <div>{children}</div>;
}
TabsContent.displayName = "TabsContent";
