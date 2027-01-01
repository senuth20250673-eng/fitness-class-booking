interface LoadingSpinnerProps {
    message?: string;
}

function LoadingSpinner({ message = 'Loading...'}: LoadingSpinnerProps) {
    return (
        <div className="loading" role="status" aria-live="polite">
            <span className="spinner" aria-hidden="true" />
            <p>{message}</p>
        </div>
    );
}

export default LoadingSpinner;