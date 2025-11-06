import React from 'react';

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
    variant?: string;
};

export const Badge = ({ children, ...props }: BadgeProps) => <span {...props}>{children}</span>;