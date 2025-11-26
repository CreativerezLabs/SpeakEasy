"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const SdkSection = () => {
  const [activeTab, setActiveTab] = useState("typescript");

  const codeSnippets = {
    typescript: `import { Mistral } from "@mistralai/mistralai";
const mistral = new Mistral({apiKey: process.env["MISTRAL_API_KEY"] ?? "",});
async function run() {const result = await mistral.chat.complete({
  model: "mistral-small-latest",
  messages: [{
    role: ChatCompletionRole.User,
    content: "What is the difference between OpenAPI & Swagger?",
  },],
});
// Handle the result
console.log(result);}
run();`,
    python: `from mistralai.client import MistralClient
from mistralai.models.chat_completion import ChatMessage
client = MistralClient(api_key=os.environ.get("MISTRAL_API_KEY"))

messages = [
    ChatMessage(role="user", content="What is the difference between OpenAPI & Swagger?")
]

# Make the API call
chat_response = client.chat(
    model="mistral-small-latest",
    messages=messages,
)

# Process the response
print(chat_response.choices[0].message.content)`,
    go: `package main

import (
    "context"
    "fmt"
    "os"

    "github.com/mistralai/client-go"
)

func main() {
    apiKey := os.Getenv("MISTRAL_API_KEY")
    client, err := mistral.NewClient(mistral.WithAPIKey(apiKey))
    if err != nil {
        fmt.Printf("Error creating client: %v\\n", err)
        return
    }

    resp, err := client.Chat(context.Background(), &mistral.ChatRequest{
        Model: "mistral-small-latest",
        Messages: []mistral.Message{
            {
                Role:    "user",
                Content: "What is the difference between OpenAPI & Swagger?",
            },
        },
    })
    if err != nil {
        fmt.Printf("Error: %v\\n", err)
        return
    }

    fmt.Println(resp.Choices[0].Message.Content)
}`,
    csharp: `using MistralAI;
using MistralAI.Models;

var apiKey = Environment.GetEnvironmentVariable("MISTRAL_API_KEY");
var client = new MistralClient(apiKey);

var messages = new[]
{
    new ChatMessage(ChatRole.User, "What is the difference between OpenAPI & Swagger?")
};

var response = await client.ChatAsync(new ChatRequest
{
    Model = "mistral-small-latest",
    Messages = messages
});

Console.WriteLine(response.Choices[0].Message.Content);`,
    java: `import com.mistralai.MistralClient;
import com.mistralai.models.ChatRequest;
import com.mistralai.models.ChatResponse;
import com.mistralai.models.Message;
import com.mistralai.models.Role;

public class MistralExample {
    public static void main(String[] args) {
        String apiKey = System.getenv("MISTRAL_API_KEY");
        MistralClient client = new MistralClient(apiKey);

        List<Message> messages = List.of(
            new Message(Role.USER, "What is the difference between OpenAPI & Swagger?")
        );

        ChatRequest request = new ChatRequest.Builder()
            .model("mistral-small-latest")
            .messages(messages)
            .build();

        ChatResponse response = client.chat(request);
        System.out.println(response.choices().get(0).message().content());
    }
}`
  };

  return (
    <section className="bg-speakeasy-black py-24">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
            Generate handwritten SDKs
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Type-safe, ergonomic SDKs in 9+ languages. Your API, available everywhere
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-speakeasy-darkgray p-4 rounded-lg col-span-3 lg:col-span-1">
            <div className="flex space-x-2 mb-4 overflow-x-auto pb-2">
              <Button
                variant={activeTab === "typescript" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("typescript")}
                className={activeTab === "typescript"
                  ? "bg-[#ffd234] hover:bg-[#ffd234] text-black"
                  : "text-gray-400 hover:text-white"
                }
              >
                TypeScript
              </Button>
              <Button
                variant={activeTab === "python" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("python")}
                className={activeTab === "python"
                  ? "bg-[#ffd234] hover:bg-[#ffd234] text-black"
                  : "text-gray-400 hover:text-white"
                }
              >
                Python
              </Button>
              <Button
                variant={activeTab === "go" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("go")}
                className={activeTab === "go"
                  ? "bg-[#ffd234] hover:bg-[#ffd234] text-black"
                  : "text-gray-400 hover:text-white"
                }
              >
                Go
              </Button>
              <Button
                variant={activeTab === "csharp" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("csharp")}
                className={activeTab === "csharp"
                  ? "bg-[#ffd234] hover:bg-[#ffd234] text-black"
                  : "text-gray-400 hover:text-white"
                }
              >
                C#
              </Button>
              <Button
                variant={activeTab === "java" ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveTab("java")}
                className={activeTab === "java"
                  ? "bg-[#ffd234] hover:bg-[#ffd234] text-black"
                  : "text-gray-400 hover:text-white"
                }
              >
                Java
              </Button>
            </div>
            <div className="code-highlight">
              <pre className="whitespace-pre-wrap overflow-x-auto scrollbar-hide">
                <code className="text-white font-mono text-sm">
                  {codeSnippets[activeTab as keyof typeof codeSnippets]}
                </code>
              </pre>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col justify-center">
            <div className="grid gap-8 grid-cols-1 md:grid-cols-2">
              <div className="bg-speakeasy-darkgray rounded-lg p-6">
                <h3 className="text-white text-xl font-semibold mb-3">Type Safety</h3>
                <p className="text-gray-400">
                  Native SDKs with automatic type checking - catch errors before they happen.
                </p>
              </div>
              <div className="bg-speakeasy-darkgray rounded-lg p-6">
                <h3 className="text-white text-xl font-semibold mb-3">IDE Completion</h3>
                <p className="text-gray-400">
                  Auto-completion and documentation in the IDE makes integration faster.
                </p>
              </div>
              <div className="bg-speakeasy-darkgray rounded-lg p-6">
                <h3 className="text-white text-xl font-semibold mb-3">Error Handling</h3>
                <p className="text-gray-400">
                  Catch and handle API errors with proper error types and messages.
                </p>
              </div>
              <div className="bg-speakeasy-darkgray rounded-lg p-6">
                <h3 className="text-white text-xl font-semibold mb-3">Multiple Languages</h3>
                <p className="text-gray-400">
                  Support customers in their preferred language, from TypeScript to Go to Python.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SdkSection;
