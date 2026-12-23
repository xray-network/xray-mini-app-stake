import { useAppStore } from "@/store/app"
import style from "./style.module.css"

export default function HomePage() {
  const network = useAppStore((state) => state.network)

  return (
    <div className="text-sm text-gray-500 dark:text-gray-300">
      <p>Mini App Name: <strong className="dark:text-white">XRAY/Stake</strong></p>
      <p>Mini Apps SDK: not connected, SDK Version: v0.0.0</p>
      <p>CW3JS Network: {network || ""}</p>
    </div>
  )
}
