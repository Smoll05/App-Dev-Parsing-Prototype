// import { useChat } from '@ai-sdk/react'
// import { ChatContainer, ChatForm, ChatMessages } from "@/components/ui/chat"
// import { MessageInput } from "@/components/ui/message-input"
// import { MessageList } from "@/components/ui/message-list"

// function Chatbox(props: string) {
//     const {
//     messages,
//     input,
//     handleInputChange,
//     handleSubmit,
//     append,
//     status,
//     stop,
//   } = useChat()
 
//   const isLoading = status === 'submitted' || status === 'streaming'
//   const lastMessage = messages.at(-1)
//   const isEmpty = messages.length === 0
//   const isTyping = lastMessage?.role === "user"
 
//   return (
//     <ChatContainer>
//       {!isEmpty ? (
//         <ChatMessages>
//           <MessageList messages={messages} isTyping={isTyping} />
//         </ChatMessages>
//       ) : null}
 
//       <ChatForm
//         className="mt-auto"
//         isPending={isLoading || isTyping}
//         handleSubmit={handleSubmit}
//       >
//         {({ files, setFiles }) => (
//           <MessageInput
//             value={input}
//             onChange={handleInputChange}
//             allowAttachments
//             files={files}
//             setFiles={setFiles}
//             stop={stop}
//             isGenerating={isLoading}
//           />
//         )}
//       </ChatForm>
//     </ChatContainer>
//   )
// }

// export default Chatbox;