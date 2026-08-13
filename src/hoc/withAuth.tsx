import type {ComponentType} from "react";

type WithAuthProps = {
    isLoggedIn: boolean;
}

export function withAuth<P extends object>(Component: ComponentType<P>) {
    return function ProtectedComponent(props: P & WithAuthProps) {
        const {isLoggedIn,...componentProps} = props;
        if (!isLoggedIn) {
            return (
                <section>
                    <p>HOC fallback</p>
                    <h2>Please log in first</h2>
                </section>
            );
        }
        return <Component {...(componentProps as P)} />;
    }
}