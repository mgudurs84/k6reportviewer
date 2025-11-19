import { useState } from "react";
import { HelpCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { metricsGlossary } from "@/lib/metricsGlossary";

export default function MetricsGlossaryDialog() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setIsOpen(true)}
        data-testid="button-help"
      >
        <HelpCircle className="h-4 w-4 mr-2" />
        Help
      </Button>
    );
  }

  return (
    <>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setIsOpen(false)}
        data-testid="button-help"
      >
        <HelpCircle className="h-4 w-4 mr-2" />
        Help
      </Button>
      
      <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
        <div 
          className="fixed left-[50%] top-[50%] z-50 w-full max-w-2xl translate-x-[-50%] translate-y-[-50%]"
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Performance Metrics Guide</CardTitle>
                  <CardDescription>
                    Understand what each metric means and how to interpret your test results
                  </CardDescription>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                  data-testid="button-close-help"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6">
            {/* Summary Metrics */}
            <div>
              <h3 className="font-medium mb-3">Summary Metrics</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.testDuration.title}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.testDuration.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.virtualUsers.title}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.virtualUsers.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.totalRequests.title}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.totalRequests.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.successRate.title}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.successRate.description}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Response Time Percentiles */}
            <div>
              <h3 className="font-medium mb-3">Response Time Percentiles</h3>
              <p className="text-sm text-muted-foreground mb-3">{metricsGlossary.responseTime.description}</p>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="font-medium">p50 (Median):</span> {metricsGlossary.responseTime.percentiles.p50}
                </div>
                <div className="text-sm">
                  <span className="font-medium">p90:</span> {metricsGlossary.responseTime.percentiles.p90}
                </div>
                <div className="text-sm">
                  <span className="font-medium">p95:</span> {metricsGlossary.responseTime.percentiles.p95}
                </div>
                <div className="text-sm">
                  <span className="font-medium">p99:</span> {metricsGlossary.responseTime.percentiles.p99}
                </div>
              </div>
            </div>

            <Separator />

            {/* HTTP Metrics */}
            <div>
              <h3 className="font-medium mb-3">HTTP Request Metrics</h3>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_duration.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_duration.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_waiting.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_waiting.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_connecting.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_connecting.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_sending.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_sending.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_receiving.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_receiving.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_blocked.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_blocked.description}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">{metricsGlossary.httpMetrics.http_req_tls_handshaking.name}</h4>
                  <p className="text-sm text-muted-foreground">{metricsGlossary.httpMetrics.http_req_tls_handshaking.description}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Statistical Terms */}
            <div>
              <h3 className="font-medium mb-3">Statistical Terms</h3>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="font-medium">Min:</span> {metricsGlossary.statistics.min}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Max:</span> {metricsGlossary.statistics.max}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Avg:</span> {metricsGlossary.statistics.avg}
                </div>
                <div className="text-sm">
                  <span className="font-medium">Med:</span> {metricsGlossary.statistics.med}
                </div>
              </div>
            </div>
          </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
