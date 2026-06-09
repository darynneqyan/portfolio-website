import { PageShell, type PageShellProps } from "./PageShell"

export function CreativePageShell({ titleGap = "mt-6", ...props }: PageShellProps) {
  return <PageShell titleGap={titleGap} {...props} />
}
