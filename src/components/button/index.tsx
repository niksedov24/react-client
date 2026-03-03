import type React from 'react';
import type { JSX } from 'react';

import { Button as HeroButton, } from '@heroui/react';



type Props = {
    children: React.ReactNode;
    icon?: React.ReactNode;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
    fullWidth?: boolean;
    color?: "default" | "primary" | "secondary" | "success" | "warning" | "danger" | undefined
};

const Button = ({
    children,
    className,
    color,
    icon,
    type,
    fullWidth,
}: Props): JSX.Element => {
    return (
        <HeroButton
            className={className}
            color={color}
            fullWidth={fullWidth}
            size="lg"
            startContent={icon}
            type={type}
            variant='light'
        >
            {children}
        </HeroButton>
    );
};

export default Button