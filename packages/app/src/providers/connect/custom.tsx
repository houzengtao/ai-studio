import { Button } from "@opencode/ui/button"
import { Field } from "@opencode/ui/field"
import { TextInput } from "@opencode/ui/text-input"
import { Textarea } from "@opencode/ui/textarea"
import { createSignal, Show } from "solid-js"
import { useLanguage } from "@/runtime/i18n/language"
import { useServerSDK } from "@/runtime/server/client"
import { useData } from "@/runtime/server/current"
import { useIntegrations } from "@/providers/catalog/integrations"
import { showToast } from "@/shell/notifications/toast"

// AI Studio: every OpenAI-compatible endpoint is served by the bundled native openai-compatible provider package.
export const CUSTOM_PROVIDER_PACKAGE = "@opencode/ai/providers/openai-compatible"

/** Picker row id that opens the custom OpenAI-compatible provider form instead of a catalog integration. */
export const CUSTOM_PROVIDER_ID = "__custom_openai_compatible__"

/** A config-safe provider id derived from the display name, kept clear of ids already in use. */
export function customProviderID(name: string, taken: ReadonlySet<string>) {
  const base =
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "custom"

  let id = base
  let suffix = 2

  while (taken.has(id)) id = `${base}-${suffix++}`

  return id
}

export function parseModelIDs(text: string) {
  const seen = new Set<string>()
  const ids: string[] = []

  for (const part of text.split(/[\n,]+/)) {
    const id = part.trim()

    if (!id || seen.has(id)) continue
    seen.add(id)
    ids.push(id)
  }

  return ids
}

export function DialogCustomProvider(props: { directory?: string; onBack: () => void; onDone: () => void }) {
  const language = useLanguage()
  const sdk = useServerSDK()
  const data = useData()
  const integrations = useIntegrations(() => props.directory)

  const [name, setName] = createSignal("")
  const [baseURL, setBaseURL] = createSignal("")
  const [apiKey, setAPIKey] = createSignal("")
  const [models, setModels] = createSignal("")
  const [error, setError] = createSignal<string>()
  const [saving, setSaving] = createSignal(false)

  const submit = async (event: SubmitEvent) => {
    event.preventDefault()

    if (saving()) return
    setError(undefined)

    const providerName = name().trim()
    const url = baseURL().trim()
    const key = apiKey().trim()
    const modelIDs = parseModelIDs(models())

    if (!providerName) return setError(language.t("dialog.provider.custom.error.name"))

    if (!/^https?:\/\/\S+$/i.test(url)) return setError(language.t("dialog.provider.custom.error.baseURL"))

    if (modelIDs.length === 0) return setError(language.t("dialog.provider.custom.error.models"))

    const taken = new Set(integrations.list().map((integration) => integration.id))
    const id = customProviderID(providerName, taken)
    const settings: Record<string, string> = { baseURL: url }

    if (key) settings.apiKey = key

    setSaving(true)

    try {
      await sdk.api.experimental.config.update({
        providers: {
          [id]: {
            name: providerName,
            package: CUSTOM_PROVIDER_PACKAGE,
            settings,
            models: Object.fromEntries(modelIDs.map((modelID) => [modelID, { name: modelID }])),
          },
        },
      })
    } catch (cause) {
      setSaving(false)
      setError(cause instanceof Error && cause.message ? cause.message : language.t("common.requestFailed"))
      return
    }

    // The server reloads config on write; refresh the catalogs now so the new provider is usable immediately.
    const ref = props.directory ? { directory: props.directory } : undefined
    data.location.provider.invalidate(ref)
    data.location.model.invalidate(ref)
    data.location.integration.invalidate(ref)
    await Promise.all([
      data.location.provider.sync(ref),
      data.location.model.sync(ref),
      data.location.integration.sync(ref),
    ]).catch(() => undefined)

    setSaving(false)
    showToast({
      variant: "success",
      icon: "circle-check",
      title: language.t("dialog.provider.custom.success"),
      description: language.t("dialog.provider.custom.success.description", { name: providerName }),
    })
    props.onDone()
  }

  const fieldClass = "!w-full"
  const errorMessage = () => {
    const value = error()

    if (!value) return

    if (value.startsWith("dialog.provider.custom.error."))
      return language.t(value as "dialog.provider.custom.error.name")

    return value
  }

  return (
    <form onSubmit={submit} class="flex min-h-0 flex-1 flex-col">
      <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <p class="text-[13px] font-[440] leading-5 tracking-[-0.04px] text-v2-text-text-muted">
          {language.t("dialog.provider.custom.description")}
        </p>
        <Field>
          <Field.Label>{language.t("dialog.provider.custom.name")}</Field.Label>
          <TextInput
            ref={(input: HTMLInputElement) => queueMicrotask(() => input.focus({ preventScroll: true }))}
            class={fieldClass}
            appearance="large"
            type="text"
            autocomplete="off"
            spellcheck={false}
            placeholder={language.t("dialog.provider.custom.name.placeholder")}
            value={name()}
            onInput={(event) => setName(event.currentTarget.value)}
          />
        </Field>
        <Field>
          <Field.Label>{language.t("dialog.provider.custom.baseURL")}</Field.Label>
          <TextInput
            class={fieldClass}
            appearance="large"
            type="url"
            autocomplete="off"
            spellcheck={false}
            placeholder={language.t("dialog.provider.custom.baseURL.placeholder")}
            value={baseURL()}
            onInput={(event) => setBaseURL(event.currentTarget.value)}
          />
        </Field>
        <Field>
          <Field.Label>{language.t("dialog.provider.custom.apiKey")}</Field.Label>
          <TextInput
            class={fieldClass}
            appearance="large"
            type="password"
            autocomplete="off"
            spellcheck={false}
            placeholder={language.t("dialog.provider.custom.apiKey.placeholder")}
            value={apiKey()}
            onInput={(event) => setAPIKey(event.currentTarget.value)}
          />
        </Field>
        <Field>
          <Field.Label>{language.t("dialog.provider.custom.models")}</Field.Label>
          <Textarea
            class="w-full font-mono text-[13px]"
            rows={5}
            autocomplete="off"
            spellcheck={false}
            placeholder={language.t("dialog.provider.custom.models.placeholder")}
            value={models()}
            onInput={(event) => setModels(event.currentTarget.value)}
          />
          <Field.Prefix class="!-mt-1 !text-[12px] !leading-[18px] !tracking-[0.05px]">
            {language.t("dialog.provider.custom.models.hint")}
          </Field.Prefix>
        </Field>
        <Show when={errorMessage()}>
          {(message) => (
            <div role="alert" class="text-xs text-v2-state-fg-danger">
              {message()}
            </div>
          )}
        </Show>
      </div>
      <div class="flex shrink-0 items-center justify-between gap-2 px-2 pt-2">
        <Button type="button" variant="ghost" onClick={() => props.onBack()}>
          {language.t("dialog.provider.custom.back")}
        </Button>
        <Button type="submit" variant="submit" disabled={saving()} aria-busy={saving()}>
          {language.t("dialog.provider.custom.submit")}
        </Button>
      </div>
    </form>
  )
}
