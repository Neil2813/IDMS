import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Send, Paperclip, Search, Bell, CheckCheck, Flag } from 'lucide-react';

interface Message {
  id: number;
  from: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  priority: boolean;
  caseId: string | null;
}

interface Notification {
  id: number;
  type: string;
  message: string;
  time: string;
}

export const DCACommunication = () => {
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null);
  const [replyText, setReplyText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const message = messages.find(m => m.id === selectedMessage);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Messages List */}
      <div className="lg:col-span-2 space-y-4">
        <div className="glass-card">
          {/* Search Header */}
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search messages..."
                className="pl-10 bg-background-secondary"
              />
            </div>
          </div>

          {/* Messages */}
          <div className="divide-y divide-border">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 cursor-pointer transition-colors hover:bg-accent/50 ${selectedMessage === msg.id ? 'bg-accent/50' : ''
                  } ${msg.unread ? 'bg-primary/5' : ''}`}
                onClick={() => setSelectedMessage(msg.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {msg.unread && (
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      )}
                      <span className={`text-sm ${msg.unread ? 'font-semibold' : ''}`}>
                        {msg.from}
                      </span>
                      {msg.priority && (
                        <Flag className="w-3 h-3 text-destructive" />
                      )}
                      {msg.caseId && (
                        <Badge variant="outline" className="text-xs">
                          {msg.caseId}
                        </Badge>
                      )}
                    </div>
                    <p className={`text-sm mt-1 ${msg.unread ? 'font-medium' : 'text-foreground-secondary'}`}>
                      {msg.subject}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 truncate">
                      {msg.preview}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        {message && (
          <div className="glass-card p-6 animate-fade-in">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-lg">{message.subject}</h3>
                <p className="text-sm text-muted-foreground">
                  From: {message.from} • {message.time}
                </p>
              </div>
              {message.caseId && (
                <Badge>{message.caseId}</Badge>
              )}
            </div>

            <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
              <p>
                {message.preview}
                {' '}This is the full message content that would be displayed when the message is selected.
                Please take appropriate action based on the case requirements and update the status accordingly.
              </p>
            </div>

            {/* Reply */}
            <div className="border-t border-border pt-4">
              <Textarea
                placeholder="Write your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="min-h-[100px] mb-3"
              />
              <div className="flex items-center justify-between">
                <Button variant="ghost" size="sm">
                  <Paperclip className="w-4 h-4 mr-2" />
                  Attach
                </Button>
                <Button className="btn-primary">
                  <Send className="w-4 h-4 mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Notifications Panel */}
      <div className="space-y-4">
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Notifications</h3>
            <Badge variant="secondary" className="ml-auto">4 new</Badge>
          </div>

          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors cursor-pointer"
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${notif.type === 'sla' ? 'bg-warning' :
                    notif.type === 'assignment' ? 'bg-primary' :
                      notif.type === 'payment' ? 'bg-success' :
                        'bg-secondary'
                  }`} />
                <div className="flex-1">
                  <p className="text-sm">{notif.message}</p>
                  <p className="text-xs text-muted-foreground">{notif.time}</p>
                </div>
              </div>
            ))}
          </div>

          <Button variant="ghost" className="w-full mt-4" size="sm">
            View All Notifications
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="glass-card p-4">
          <h3 className="font-semibold mb-4">Today's Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Calls Made</span>
              <span className="font-semibold">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Emails Sent</span>
              <span className="font-semibold">8</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Cases Updated</span>
              <span className="font-semibold">15</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Payments Logged</span>
              <span className="font-semibold text-success">3</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
