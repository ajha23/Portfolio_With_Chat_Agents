import { cn } from '@/lib/utils';
import Container from '../layout/Container';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export default function Section({ children, className, containerClassName }: SectionProps) {
  return (
    <section className={cn('py-20', className)}>
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

