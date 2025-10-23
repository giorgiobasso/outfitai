import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function Contact() {
    return (
        <div className="font-sans justify-center items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
            <Card>
                <CardHeader>
                    <CardTitle>Contact Us</CardTitle>
                    <CardDescription>Heres how you can reach us</CardDescription>
                    <CardAction>Card Action</CardAction>
                </CardHeader>
                <CardContent>
                    <p>Card Content</p>
                    <p>my@email.com</p>
                </CardContent>
                <CardFooter>
                    <p>premiumstreer 187, mycity 6354</p>
                </CardFooter>
            </Card>
        </div>
    )
}