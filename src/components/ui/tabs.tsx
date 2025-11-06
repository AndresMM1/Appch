import React from 'react';

export const Tabs = ({ children, ...props }: React.HTMLAttributes<HTMLDivElement> & {defaultValue?: string}) => <div {...props}>{children}</div>;
export const TabsList = ({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) => <div {...props}>{children}</div>;
export const TabsTrigger = ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & {value: string}) => <button {...props}>{children}</button>;
export const TabsContent = ({ children, ...props }: React.HTMLAttributes<HTMLDivElement> & {value: string}) => <div {...props}>{children}</div>;