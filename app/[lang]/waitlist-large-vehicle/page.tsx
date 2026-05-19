"use client"

import { Copy, FileDown, Home, RotateCcw } from "lucide-react"
import { useParams, useRouter } from "next/navigation"
import { useCallback, useRef, useState } from "react"
import type { DrawIoEmbedRef } from "react-drawio"
import { DrawIoEmbed } from "react-drawio"
import { Button } from "@/components/ui/button"
import {
    WAITLIST_LARGE_VEHICLE_DIAGRAM_FILENAME,
    WAITLIST_LARGE_VEHICLE_DIAGRAM_XML,
} from "@/lib/waitlist-large-vehicle-diagram"

export default function WaitlistLargeVehicleDiagramPage() {
    const router = useRouter()
    const params = useParams<{ lang: string }>()
    const lang = params.lang || "en"
    const drawioRef = useRef<DrawIoEmbedRef | null>(null)
    const [diagramXml, setDiagramXml] = useState(
        WAITLIST_LARGE_VEHICLE_DIAGRAM_XML,
    )
    const [status, setStatus] = useState("Loading local draw.io canvas")

    const drawioBaseUrl =
        process.env.NEXT_PUBLIC_DRAWIO_BASE_URL || "https://embed.diagrams.net"

    const reloadTemplate = useCallback(() => {
        setDiagramXml(WAITLIST_LARGE_VEHICLE_DIAGRAM_XML)
        drawioRef.current?.load({
            xml: WAITLIST_LARGE_VEHICLE_DIAGRAM_XML,
            autosave: true,
        })
        setStatus("Template reloaded")
    }, [])

    const downloadDiagram = useCallback(() => {
        const blob = new Blob([diagramXml], {
            type: "application/vnd.jgraph.mxfile+xml",
        })
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.href = url
        link.download = WAITLIST_LARGE_VEHICLE_DIAGRAM_FILENAME
        link.click()
        URL.revokeObjectURL(url)
        setStatus("Diagram downloaded")
    }, [diagramXml])

    const copyXml = useCallback(async () => {
        await navigator.clipboard.writeText(diagramXml)
        setStatus("XML copied")
    }, [diagramXml])

    return (
        <main className="flex h-screen min-h-[640px] flex-col bg-background text-foreground">
            <header className="flex min-h-20 flex-col gap-3 border-b border-border bg-surface-0 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
                <div className="min-w-0">
                    <h1 className="truncate text-lg font-semibold tracking-normal md:text-xl">
                        Waitlist to VRP Dasher Supply Architecture
                    </h1>
                    <p className="mt-1 max-w-4xl text-sm text-muted-foreground">
                        Editable draw.io diagram for passing facility waitlisted
                        dasher supply from waitlist-service into parcel-service
                        and then into Deep Red VRP.
                    </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <span className="mr-1 min-w-28 text-sm text-muted-foreground">
                        {status}
                    </span>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={reloadTemplate}
                    >
                        <RotateCcw />
                        Reload
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={copyXml}
                    >
                        <Copy />
                        Copy XML
                    </Button>
                    <Button type="button" size="sm" onClick={downloadDiagram}>
                        <FileDown />
                        Download .drawio
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => router.push(`/${lang}`)}
                    >
                        <Home />
                        App
                    </Button>
                </div>
            </header>

            <section className="min-h-0 flex-1 bg-surface-1 p-2 md:p-4">
                <div className="h-full overflow-hidden rounded-md border border-border bg-white shadow-sm">
                    <DrawIoEmbed
                        ref={drawioRef}
                        autosave
                        xml={WAITLIST_LARGE_VEHICLE_DIAGRAM_XML}
                        onLoad={() => setStatus("Diagram ready")}
                        onAutoSave={(data) => {
                            if (data.xml) setDiagramXml(data.xml)
                        }}
                        baseUrl={drawioBaseUrl}
                        configuration={{ confirmExit: false }}
                        urlParameters={{
                            ui: "sketch",
                            spin: false,
                            libraries: false,
                            modified: false,
                            keepmodified: false,
                            saveAndExit: false,
                            noSaveBtn: true,
                            noExitBtn: true,
                            dark: false,
                            lang,
                        }}
                    />
                </div>
            </section>
        </main>
    )
}
