export const dynamic = "force-static";
import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";
import { readFile } from "node:fs/promises";
import { join } from "node:path";


const size = {
    width: 1200,
    height: 630,
};

const asset = (path: string) => readFile(join(process.cwd(), "public", path));

const styles = {
    outerWrapper: {
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#ffffff",
        position: "relative",
    },
    middleWrapper: {
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#ffffff",
        position: "relative",
        padding: "40px",
    },
    wrapper: {
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#fafafa",
        position: "relative",
        padding: "40px",
        border: "1px solid #e5e5e5",
        borderRadius: "12px",
    },
    imageSection: {
        position: "absolute",
        top: "40px",
        left: "40px",
        display: "flex",
        alignItems: "center",
        zIndex: "2",
    },
    mainContainer: {
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-end",
        height: "100%",
        width: "100%",
        position: "relative",
        zIndex: "1",
    },
    image: {
        width: "140px",
        height: "140px",
        borderRadius: "24px",
        border: "4px solid #e5e5e5",
        objectFit: "cover",
    },
    title: {
        fontFamily: "Clash Display",
        fontSize: "48px",
        fontWeight: "600",
        lineHeight: "1.1",
        textAlign: "left",
        color: "#000000",
        marginBottom: "16px",
        letterSpacing: "-0.02em",
        maxWidth: "900px",
    },
    description: {
        fontSize: "20px",
        fontWeight: "400",
        lineHeight: "1.5",
        textAlign: "left",
        maxWidth: "800px",
        color: "#404040",
        marginBottom: "32px",
        textWrap: "balance",
    },
} as const;

// Runs once at build time. Errors are not caught, so a broken card fails the build.
export async function GET() {
    const [cabinetGrotesk, clashDisplay, avatar] = await Promise.all([
        asset("fonts/CabinetGrotesk-Medium.ttf"),
        asset("fonts/ClashDisplay-Semibold.ttf"),
        asset("me.jpg"),
    ]);
    const imageUrl = `data:image/jpeg;base64,${avatar.toString("base64")}`;

    return new ImageResponse(
        (
            <div style={styles.outerWrapper}>
                <div style={styles.middleWrapper}>
                    <div style={styles.wrapper}>
                        <div style={styles.imageSection}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={imageUrl} alt={DATA.name} style={styles.image} />
                        </div>
                        <div style={styles.mainContainer}>
                            <div style={styles.title}>{DATA.name}</div>
                            <div style={styles.description}>{DATA.description}</div>
                        </div>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                { name: "Cabinet Grotesk", data: cabinetGrotesk, weight: 400, style: "normal" },
                { name: "Clash Display", data: clashDisplay, weight: 600, style: "normal" },
            ],
        }
    );
}
