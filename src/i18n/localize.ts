import { cloneElement, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { translateText } from '@/i18n/translations';
import type { Locale } from '@/i18n/translations';

interface LocalizableProps {
  children?: ReactNode;
  alt?: string;
  'aria-label'?: string;
  label?: string;
  placeholder?: string;
  title?: string;
  translate?: 'yes' | 'no';
}

export function localizeNode(node: ReactElement, locale: Locale): ReactElement;
export function localizeNode(node: ReactNode, locale: Locale): ReactNode;
export function localizeNode(node: ReactNode, locale: Locale): ReactNode {
  if (typeof node === 'string') return translateText(node, locale);
  if (Array.isArray(node)) return node.map((child) => localizeNode(child, locale));
  if (!isValidElement<LocalizableProps>(node) || node.props.translate === 'no') {
    return node;
  }

  const props: LocalizableProps = { ...node.props };
  if (props.children !== undefined) {
    props.children = localizeNode(props.children, locale);
  }
  for (const attribute of ['alt', 'aria-label', 'label', 'placeholder', 'title'] as const) {
    const value = props[attribute];
    if (typeof value === 'string') {
      props[attribute] = translateText(value, locale);
    }
  }

  return cloneElement(node as ReactElement<LocalizableProps>, props);
}
