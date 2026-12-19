import { cn } from '@/shared/lib/utils';
import { ProjectVisual } from '../ProjectVisual';
import type { ShowcaseProject } from './types';

export interface ProjectMediaProps {
  project: ShowcaseProject;
  className?: string;
}

/**
 * Card screenshot. Falls back to the schematic visual when the project has
 * no images yet, so every card always renders something meaningful.
 */
export function ProjectMedia({ project, className }: ProjectMediaProps) {
  if (project.images[0]) {
    return (
      <img
        src={project.images[0]}
        alt=""
        loading="lazy"
        draggable={false}
        className={cn('aspect-[16/10] w-full object-cover', className)}
      />
    );
  }

  return (
    <ProjectVisual
      visualKey={project.visualKey}
      variant="print"
      className={cn('border-0', className)}
    />
  );
}
