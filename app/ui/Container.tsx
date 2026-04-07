import React from "react";
import { tv } from "tailwind-variants";
import { WrapperProps } from "@/app/ui/utils";

const Container = ({ children, className }: WrapperProps) => {
  const containerClasses = tv({
    base: "relative mx-auto flex max-w-7xl flex-col"
  });
  return <div className={containerClasses({ className })}>{children}</div>;
};

export default Container;
