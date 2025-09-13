// "use client";

// import * as React from "react";
// import { GalleryVerticalEnd } from "lucide-react";

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
// } from "@/components/ui/sidebar";
// import { Button } from "./ui/button";
// import { UserButton, useUser } from "@clerk/nextjs";
// import { ChannelList, divMod } from "stream-chat-react";
// import { ChannelFilters, ChannelSort } from "stream-chat";
// import { NewChatDialog } from "./ui/NewChatDialog";

// // This is sample data.

// export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
//   const { user } = useUser();

//   const filter: ChannelFilters = {
//     members: { $in: [user?.id as string] },
//     type: { $in: ["message", "team"] },
//   };

//   const option = { presnce: true, state: true };
//   const sort: ChannelSort = { last_message_at: -1 };

//   return (
//     <Sidebar variant="floating" {...props}>
//       <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton size="lg" asChild>
//               <div className="flex items-center justify-between w-full">
//                 <div className="flex flex-col ">
//                   <span className="text-xs text-muted-foreground ">
//                     Welcome back
//                   </span>
//                   <span className="text-sm font-semibold ">
//                     {user?.firstName} {user?.lastName}
//                   </span>
//                 </div>
//                 <UserButton signInUrl="/sign-in" />
//               </div>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>
//       <SidebarContent>
//         <SidebarGroup>
//           <SidebarMenu className="gap-2">
//             <NewChatDialog>
//               <Button className="w-full" variant="outline">
//                 Start New Chat
//               </Button>
//             </NewChatDialog>

//             {/* Channnel list */}
//             <ChannelList
//               sort={sort}
//               filters={filter}
//               options={option}
//               EmptyStateIndicator={() => (
//                 <div className="flex flex-col items-center justify-center h-full py-12 px-4">
//                   <div className="text-6xl mb-6 opacity-20 ">💬</div>
//                   <h2 className="text-xl font-medium text-foreground mb-2">
//                     Ready to chart?
//                   </h2>
//                   <div className="text-sm text-muted-foreground text-center leading-relaxed max-w-[200px]  ">
//                     Your conversation will appear here once you start chatting
//                     with others
//                   </div>
//                 </div>
//               )}
//             />
//           </SidebarMenu>
//         </SidebarGroup>
//       </SidebarContent>
//     </Sidebar>
//   );
// }

"use client";

import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { UserButton, useUser } from "@clerk/nextjs";
import { ChannelList } from "stream-chat-react";
import { ChannelFilters, ChannelSort } from "stream-chat";
import { NewChatDialog } from "./ui/NewChatDialog";
import { useChatContext } from "stream-chat-react";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useUser();
  const { channel } = useChatContext(); // 👈 Get active channel

  const filter: ChannelFilters = {
    members: { $in: [user?.id as string] },
    type: { $in: ["messaging", "team"] }, // 👈 fix typo "message"
  };

  const option = { presence: true, state: true };
  const sort: ChannelSort = { last_message_at: -1 };

  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col ">
                  <span className="text-xs text-muted-foreground">
                    Welcome back
                  </span>
                  <span className="text-sm font-semibold">
                    {user?.firstName} {user?.lastName}
                  </span>
                </div>
                <UserButton signInUrl="/sign-in" />
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-2">
            <NewChatDialog>
              <Button className="w-full" variant="outline">
                Start New Chat
              </Button>
            </NewChatDialog>

            {/* Channel list */}
            <ChannelList
              sort={sort}
              filters={filter}
              options={option}
              EmptyStateIndicator={() =>
                !channel && ( // 👈 Only show when no active channel
                  <div className="flex flex-col items-center justify-center h-full py-12 px-4">
                    <div className="text-6xl mb-6 opacity-20">💬</div>
                    <h2 className="text-xl font-medium text-foreground mb-2">
                      Ready to chat?
                    </h2>
                    <div className="text-sm text-muted-foreground text-center leading-relaxed max-w-[200px]">
                      Your conversation will appear here once you start chatting
                      with others
                    </div>
                  </div>
                )
              }
            />
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
