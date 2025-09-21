
interface MockIndicatorProps {
  readonly visible?: boolean;
}

export function ModernMockIndicator({ visible = true }: MockIndicatorProps) {
  // Component hidden for production
  return null;
}