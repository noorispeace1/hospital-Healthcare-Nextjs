"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DoctorApprovalTable from "./doctor-approval-table";

export default function DoctorApprovalTabs() {
  return (
    <Tabs defaultValue="pending" className="space-y-6">
      <TabsList className="bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-lg">
        <TabsTrigger value="pending">Pending Verification</TabsTrigger>
        <TabsTrigger value="approved">Approved Doctors</TabsTrigger>
        <TabsTrigger value="rejected">Rejected</TabsTrigger>
        <TabsTrigger value="all">All Registrations</TabsTrigger>
      </TabsList>
      <TabsContent value="pending">
        <DoctorApprovalTable status="PENDING" />
      </TabsContent>
      <TabsContent value="approved">
        <DoctorApprovalTable status="APPROVED" />
      </TabsContent>
      <TabsContent value="rejected">
        <DoctorApprovalTable status="REJECTED" />
      </TabsContent>
      <TabsContent value="all">
        <DoctorApprovalTable status="ALL" />
      </TabsContent>
    </Tabs>
  );
}
