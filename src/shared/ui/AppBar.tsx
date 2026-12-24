import type { ReactNode } from "react";

type AppBarProps = {
  title: string;
  children?: ReactNode;
};

export function AppBar({title,children}:AppBarProps){
    return(
        <header className="flex items-center justify-between bg-brand p-4 text-ink">
            <h1 className="text-lg">{title}</h1>
            <div className="flex items-center gap-2">{children}</div>
        </header>
    );
}