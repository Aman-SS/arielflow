import type { MDXComponents } from 'mdx/types'
import { Callout, Step, CodeBlock } from './components/DocsComponents'
 
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Callout,
    Step,
    CodeBlock,
  }
}
