import { GripVertical } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";

import { cn } from "@/lib/utils";

const ResizablePanelGroup = ({ className, ...props }) => (
  <ResizablePrimitive.PanelGroup
    className={cn("flex w-full h-full", className)}
    {...props}
  />
);

const ResizablePanel = ResizablePrimitive.Panel;

const ResizableHandle = ({ withHandle, className, ...props }) => (
  <ResizablePrimitive.Handle
    className={cn(
      "flex items-center justify-center transition-colors hover:bg-accent hover:text-accent-foreground data-[resize=horizontal]:h-full data-[resize=vertical]:w-full",
      className
    )}
    {...props}
  >
    {withHandle && (
      <GripVertical className="h-4 w-4" />
    )}
  </ResizablePrimitive.Handle>
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
