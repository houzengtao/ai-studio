import { Button } from "@opencode/ui/button"
import { useDialog } from "@opencode/ui/context/dialog"
import { Dialog, DialogFooter, DialogHeader, DialogTitleGroup } from "@opencode/ui/dialog"

export function DialogAboutSupport() {
  const dialog = useDialog()

  return (
    <Dialog fit>
      <DialogHeader>
        <DialogTitleGroup
          title="About"
          description={
            <div class="flex flex-col gap-1.5">
              <div>技術支持：Tom HOU</div>
              <div>網址：blog.hwzngroup.org</div>
              <div>聯係方式：houzengtao2021@gmail.com</div>
              <div>　　　　　tomhou@hkbu.edu.hk</div>
            </div>
          }
        />
      </DialogHeader>
      <DialogFooter>
        <Button type="button" variant="neutral" autofocus onClick={() => dialog.close()}>
          OK
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
