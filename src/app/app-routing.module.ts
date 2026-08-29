import { LocationStrategy, PathLocationStrategy } from '@angular/common';
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/pages/home/home.component';
import { WhyusComponent } from './components/pages/whyus/whyus.component';
import { LiacComponent } from './components/pages/liac/liac.component';
// import { JobfairComponent } from './components/pages/jobfair/jobfair.component';
// import { DigitalMarketingComponent } from './components/pages/courses/pages/digital-marketing/digital-marketing.component';
// import { ArtsComponent } from './components/pages/courses/pages/arts/arts.component';
// import { BusinessAdministrationComponent } from './components/pages/courses/pages/business-administration/business-administration.component';
// import { CommerceComponent } from './components/pages/courses/pages/commerce/commerce.component';
// import { FinanceComponent } from './components/pages/courses/pages/finance/finance.component';
// import { HumanResourcesComponent } from './components/pages/courses/pages/human-resources/human-resources.component';
// import { OperationsComponent } from './components/pages/courses/pages/operations/operations.component';
import { LsdbCoursesComponent } from './components/pages/courses/pages/lsdb-courses/lsdb-courses.component';
import { ContactusComponent } from './components/pages/contactus/contactus.component';
// import { EventRegistrationComponent } from './components/forms/event-registration/event-registration.component';
import { ArtsRegistrationFormComponent } from './components/pages/courses/forms/arts-registration-form/arts-registration-form.component';
import { DigitalMarketingRegistrationFormComponent } from './components/pages/courses/forms/digital-marketing-registration-form/digital-marketing-registration-form.component';
import { CommerceRegistrationFormComponent } from './components/pages/courses/forms/commerce-registration-form/commerce-registration-form.component';
import { BaRegistrationFormComponent } from './components/pages/courses/forms/ba-registration-form/ba-registration-form.component';
import { FinanceRegistrationFormComponent } from './components/pages/courses/forms/finance-registration-form/finance-registration-form.component';
import { HrRegistrationFormComponent } from './components/pages/courses/forms/hr-registration-form/hr-registration-form.component';
import { OperationsRegistrationFormComponent } from './components/pages/courses/forms/operations-registration-form/operations-registration-form.component';
import { ExpressYourInterestComponent } from './components/pages/courses/forms/express-your-interest/express-your-interest.component';
// import { LmsLoginComponent } from './components/forms/lms-login/lms-login.component';
import { CoursePaymentComponent } from './components/pages/courses/forms/course-payment/course-payment.component';
import { CourseRegistrationSuccessComponent } from './components/pages/courses/pages/course-registration-success/course-registration-success.component';
import { GpisComponent } from './components/pages/gpis/gpis.component';
// import { EventsComponent } from './components/pages/events/events.component';
// import { ServicesV2Component } from './components/pages/services-v2/services-v2.component';
import { MarketplaceFormComponent } from './components/forms/marketplace-form/marketplace-form.component';
import { MarketplaceSuccessComponent } from './components/pages/marketplace-success/marketplace-success.component';
import { ProjectsAndSolutionsFormComponent } from './components/forms/projects-and-solutions-form/projects-and-solutions-form.component';
import { TrainingProgrammesFormComponent } from './components/forms/training-programmes-form/training-programmes-form.component';
import { ProjectsAndSolutionsSuccessComponent } from './components/pages/projects-and-solutions-success/projects-and-solutions-success.component';
import { TrainingProgrammesSuccessComponent } from './components/pages/training-programmes-success/training-programmes-success.component';
// import { ProjectsAndSolutionsComponent } from './components/pages/projects-and-solutions/projects-and-solutions.component';
import { TrainingProgrammesComponent } from './components/pages/training-programmes/training-programmes.component';
import { MembershipComponent } from './components/pages/membership/membership.component';
// import { CareersPageComponent } from './components/careers/careers-page/careers-page.component';
import { PastEventsComponent } from './components/pages/past-events/past-events.component';
// import { Liac2023Component } from './components/pages/liac2023/liac2023.component';
// import { PuneInviteesComponent } from './components/pages/liac2023/pune-invitees/pune-invitees.component';
import { RegistrationsComponent } from './components/pages/registrations/registrations.component';
import { WebinarsComponent } from './components/pages/webinars/webinars.component';
import { WebinarEmailRegistrationComponent } from './components/webinars/paid-webinars/webinar-email-registration/webinar-email-registration.component';
import { WebinarRegistrationSuccessComponent } from './components/webinars/paid-webinars/webinar-registration-success/webinar-registration-success.component';
import { NotFoundComponent } from './components/pages/not-found/not-found.component';
import { ExpertsPanelComponent } from './components/pages/experts-panel/experts-panel.component';
import { Section1Component } from './components/pages/contributers-page/section1/section1.component';
import { Section2Component } from './components/pages/contributers-page/section2/section2.component';
import { Section3Component } from './components/pages/contributers-page/section3/section3.component';
import { Section4Component } from './components/pages/contributers-page/section4/section4.component';
import { MessagesComponent } from './components/commom/messages/messages.component';
// import { DirectMessageComponent } from './components/pages/direct-message/direct-message.component';
import { Liac2024awardsComponent } from './components/pages/liac2024/forms/liac2024awards/liac2024awards.component';
import { ExhibitionHomeComponent } from './components/pages/liac2024/exhibition/exhibition-home/exhibition-home.component';
import { ExhibitionDetailsComponent } from './components/pages/liac2024/exhibition/exhibition-details/exhibition-details.component';
// import { DetailsComponent } from './components/pages/liac2024/forms/liac2024exhibition/details/details.component';
import { LoginComponent } from './components/pages/liac2024/forms/liac2024exhibition/login/login.component';
import { MessageComponent } from './components/commom/message/message.component';
import { ExhibitionEmailVerificationComponent } from './components/pages/liac2024/exhibition/exhibition-email-verification/exhibition-email-verification.component';
import { FreeWebinarEmailVerificationComponent } from './components/webinars/free-webinars/free-webinar-email-verification/free-webinar-email-verification.component';
import { LreaHomePageComponent } from './components/pages/lrea/lrea-home-page/lrea-home-page.component';
import { LreaEmailVerificationComponent } from './components/pages/lrea/lrea-email-verification/lrea-email-verification.component';
// import { WebinarRegistrationPageComponent } from './components/webinars/free-webinars/webinar-registration-page/webinar-registration-page.component';
import { Category1Component } from './components/pages/lrea/awards/category1/category1.component';
import { Category2Component } from './components/pages/lrea/awards/category2/category2.component';
import { Category3Component } from './components/pages/lrea/awards/category3/category3.component';
import { Category4Component } from './components/pages/lrea/awards/category4/category4.component';
import { Category5Component } from './components/pages/lrea/awards/category5/category5.component';
import { Category6Component } from './components/pages/lrea/awards/category6/category6.component';
import { Category7Component } from './components/pages/lrea/awards/category7/category7.component';
import { Category8Component } from './components/pages/lrea/awards/category8/category8.component';
import { Category9Component } from './components/pages/lrea/awards/category9/category9.component';
import { Category10Component } from './components/pages/lrea/awards/category10/category10.component';
import { Category11Component } from './components/pages/lrea/awards/category11/category11.component';
import { Category12Component } from './components/pages/lrea/awards/category12/category12.component';
import { Category13Component } from './components/pages/lrea/awards/category13/category13.component';
import { Category14Component } from './components/pages/lrea/awards/category14/category14.component';
import { Category15Component } from './components/pages/lrea/awards/category15/category15.component';
import { Category16Component } from './components/pages/lrea/awards/category16/category16.component';
import { Category17Component } from './components/pages/lrea/awards/category17/category17.component';
import { Category18Component } from './components/pages/lrea/awards/category18/category18.component';
import { AwardsEmailVerificationComponent } from './components/pages/liac2024/awards/awards-email-verification/awards-email-verification.component';
// import { Liac2024homepageComponent } from './components/pages/liac2024/pages/liac2024homepage/liac2024homepage.component';
import { SuccessComponent } from './components/pages/liac2024/common/success/success.component';
import { Liac2024attendeeComponent } from './components/pages/liac2024/forms/liac2024attendee/liac2024attendee.component';
import { AttendeeEmailVerificationComponent } from './components/pages/liac2024/attendee/attendee-email-verification/attendee-email-verification.component';
import { Liac2024speakerComponent } from './components/pages/liac2024/forms/liac2024speaker/liac2024speaker.component';
import { SpeakerEmailVerificationComponent } from './components/pages/liac2024/speaker/speaker-email-verification/speaker-email-verification.component';
import { PrivacyPolicyComponent } from './components/pages/privacy-policy/privacy-policy.component';
import { TermsAndConditionsComponent } from './components/pages/terms-and-conditions/terms-and-conditions.component';
import { ExpoComponent } from './components/pages/liac2024/forms/liac2024exhibition/expo/expo.component';
import { EmailFormComponent } from './components/pages/liac2024/exhibition/forgot-password/email-form/email-form.component';
import { PasswordFormComponent } from './components/pages/liac2024/exhibition/forgot-password/password-form/password-form.component';
import { Webinar4Component } from './components/webinars/free-webinars/webinar4/webinar4.component';
import { Webinar5Component } from './components/webinars/free-webinars/webinar5/webinar5.component';
import { Webinar6Component } from './components/webinars/free-webinars/webinar6/webinar6.component';
import { Section5Component } from './components/pages/contributers-page/section5/section5.component';
import { Webinar7Component } from './components/webinars/free-webinars/webinar7/webinar7.component';
// import { WebinarOneComponent } from './components/webinars/paid-webinars/webinar-one/webinar-one.component';
import { WebinarEmailVerificationComponent } from './components/webinars/paid-webinars/webinar-email-verification/webinar-email-verification.component';
import { WebinarPaymentComponent } from './components/webinars/paid-webinars/webinar-payment/webinar-payment.component';
import { CollegeRegistrationSuccessComponent } from './components/pages/scholarship/college-registration-success/college-registration-success.component';
import { ScholarshipProgramCollegeFacultyRegistrationComponent } from './components/pages/scholarship/scholarship-program-college-faculty-registration/scholarship-program-college-faculty-registration.component';
import { ScholarshipProgramCollegeRegistrationComponent } from './components/pages/scholarship/scholarship-program-college-registration/scholarship-program-college-registration.component';
import { ScholarshipProgramStudentRegistrationComponent } from './components/pages/scholarship/scholarship-program-student-registration/scholarship-program-student-registration.component';
import { ScholarshipProgramComponent } from './components/pages/scholarship/scholarship-program/scholarship-program.component';
import { StudentRegistrationSuccessComponent } from './components/pages/scholarship/student-registration-success/student-registration-success.component';
import { PaymentComponent } from './components/pages/liac2024/forms/liac2024exhibition/payment/payment.component';
import { JrtHomeComponent } from './components/pages/jrt/jrt-home/jrt-home.component';
import { JrtStudentComponent } from './components/pages/jrt/jrt-student/jrt-student.component';
import { JrtCollegeFacultyComponent } from './components/pages/jrt/jrt-college-faculty/jrt-college-faculty.component';
import { JrtCollegeComponent } from './components/pages/jrt/jrt-college/jrt-college.component';
import { JrtStudentEmailVerificationComponent } from './components/pages/jrt/jrt-student-email-verification/jrt-student-email-verification.component';
import { JrtStudentSuccessComponent } from './components/pages/jrt/jrt-student-success/jrt-student-success.component';
import { JrtCollegeSuccessComponent } from './components/pages/jrt/jrt-college-success/jrt-college-success.component';
import { LivePageComponent } from './components/pages/liac2024/pages/live-page/live-page.component';
// import { SpeakerMessageComponent } from './components/pages/liac2024/message/speaker-message/speaker-message.component';
// import { AwardMessageComponent } from './components/pages/liac2024/message/award-message/award-message.component';
// import { ExpoMessageComponent } from './components/pages/liac2024/message/expo-message/expo-message.component';
import { DemoComponent } from './components/pages/liac2024/pages/demo/demo.component';
// import { AttendeeMessageComponent } from './components/pages/liac2024/message/attendee-message/attendee-message.component';
import { CourseEmailVerificationComponent } from './components/pages/courses/pages/course-email-verification/course-email-verification.component';
import { CarnivalComponent } from './components/pages/carnival/carnival.component';
import { CarnivalVidGeniusComponent } from './components/pages/carnival-vid-genius/carnival-vid-genius.component';
import { CarnivalActivitiesComponent } from './components/pages/carnival-activities/carnival-activities.component';
import { Webinar2Component } from './components/webinars/free-webinars/webinar2/webinar2.component';
import { WorkreadyComponent } from './components/forms/workready/workready.component';
import { CoursesV2Component } from './components/pages/courses/pages/courses-v2/courses-v2.component';
import { ArtsV2Component } from './components/pages/courses/pages/arts-v2/arts-v2.component';
import { BaV2Component } from './components/pages/courses/pages/ba-v2/ba-v2.component';
import { CommerceV2Component } from './components/pages/courses/pages/commerce-v2/commerce-v2.component';
import { FinanceV2Component } from './components/pages/courses/pages/finance-v2/finance-v2.component';
import { DmV2Component } from './components/pages/courses/pages/dm-v2/dm-v2.component';
import { HrV2Component } from './components/pages/courses/pages/hr-v2/hr-v2.component';
import { OperationsV2Component } from './components/pages/courses/pages/operations-v2/operations-v2.component';
import { FaqComponent } from './components/pages/courses/pages/faq/faq.component';
import { Webinar3Component } from './components/webinars/free-webinars/webinar3/webinar3.component';
import { TmLoginComponent } from './taskManagement/components/authentication/tm-login/tm-login.component';
import { TmForgotPasswordComponent } from './taskManagement/components/authentication/tm-forgot-password/tm-forgot-password.component';
// import { TaskListComponent } from './taskManagement/components/pages/tasks/task-list/task-list.component';
import { CreateTaskComponent } from './taskManagement/components/pages/tasks/create-task/create-task.component';
import { TaskDetailsComponent } from './taskManagement/components/pages/tasks/task-details/task-details.component';
import { UpdateTaskComponent } from './taskManagement/components/pages/tasks/update-task/update-task.component';
import { UpdateTaskStatusComponent } from './taskManagement/components/pages/tasks/update-task-status/update-task-status.component';
import { AssignProjectComponent } from './taskManagement/components/pages/projects/assign-project/assign-project.component';
import { CreateProjectComponent } from './taskManagement/components/pages/projects/create-project/create-project.component';
import { ProjectDetailsComponent } from './taskManagement/components/pages/projects/project-details/project-details.component';
import { ProjectsListComponent } from './taskManagement/components/pages/projects/projects-list/projects-list.component';
import { UpdateProjectComponent } from './taskManagement/components/pages/projects/update-project/update-project.component';
import { ProjectTasksComponent } from './taskManagement/components/pages/projects/project-tasks/project-tasks.component';
import { CreateUserComponent } from './taskManagement/components/pages/users/create-user/create-user.component';
import { UsersListComponent } from './taskManagement/components/pages/users/users-list/users-list.component';
import { UserDetailsComponent } from './taskManagement/components/pages/users/user-details/user-details.component';
import { ScholarshipFormComponent } from './components/forms/scholarship/scholarship-form/scholarship-form.component';
import { ScholarshipFormVerificationComponent } from './components/forms/scholarship/scholarship-form-verification/scholarship-form-verification.component';
// import { ScholarshipRegistrationSuccessComponent } from './components/forms/scholarship/scholarship-registration-success/scholarship-registration-success.component';
import { ScholarshipMessageComponent } from './components/forms/scholarship/scholarship-message/scholarship-message.component';
import { ScholarshipSuccessComponent } from './components/forms/scholarship/scholarship-success/scholarship-success.component';
import { UserTasksComponent } from './taskManagement/components/pages/users/user-tasks/user-tasks.component';
import { IitpComponent } from './components/pages/courses/pages/iitp/iitp.component';
import { IitpFormComponent } from './components/pages/courses/forms/iitp-form/iitp-form.component';
import { IitpVerificationComponent } from './components/pages/courses/pages/iitp-verification/iitp-verification.component';
import { IitpSuccessComponent } from './components/pages/courses/pages/iitp-success/iitp-success.component';
import { TaskListForProjectComponent } from './taskManagement/components/pages/tasks/task-list-for-project/task-list-for-project.component';
import { DashboardComponent } from './taskManagement/components/common/dashboard/dashboard.component';
import { MembersListComponent } from './components/pages/liac2024/exhibition/members-list/members-list.component';
import { WebinarTimerComponent } from './components/webinars/common/webinar-timer/webinar-timer.component';
// import { Webinar8Component } from './components/webinars/free-webinars/webinar8/webinar8.component';
import { Webinar1Component } from './components/webinars/free-webinars/webinar1/webinar1.component';
import { PastWebinarPageComponent } from './components/webinars/free-webinars/past-webinar-page/past-webinar-page.component';
import { GlobalInternsComponent } from './components/pages/global-interns/global-interns.component';
// import { Webinar9Component } from './components/webinars/free-webinars/webinar9/webinar9.component';
// import { Webinar10Component } from './components/webinars/free-webinars/webinar10/webinar10.component';
// import { GlobalPositionStrategy } from '@angular/cdk/overlay';
import { GlobalResourceMarketplaceComponent } from './components/pages/global-resource-marketplace/global-resource-marketplace.component';
import { Webinar11Component } from './components/webinars/free-webinars/webinar11/webinar11.component';
import { GlobalProjectsSolutionsComponent } from './components/pages/global-projects-solutions/global-projects-solutions.component';
// import { Webinar12Component } from './components/webinars/free-webinars/webinar12/webinar12.component';
// import { Webinar13Component } from './components/webinars/free-webinars/webinar13/webinar13.component';
// import { Webinar14Component } from './components/webinars/free-webinars/webinar14/webinar14.component';
// import { Webinar15Component } from './components/webinars/free-webinars/webinar15/webinar15.component';
import { Webinar16Component } from './components/webinars/free-webinars/webinar16/webinar16.component';
// import { Webinar17Component } from './components/webinars/free-webinars/webinar17/webinar17.component';
// import { Webinar19Component } from './components/webinars/free-webinars/webinar19/webinar19.component';
// import { Webinar18Component } from './components/webinars/free-webinars/webinar18/webinar18.component';
// import { Webinar20Component } from './components/webinars/free-webinars/webinar20/webinar20.component';
// import { Webinar21Component } from './components/webinars/free-webinars/webinar21/webinar21.component';
// import { Webinar23Component } from './components/webinars/free-webinars/webinar23/webinar23.component';
// import { Webinar22Component } from './components/webinars/free-webinars/webinar22/webinar22.component';
// import { Webinar24Component } from './components/webinars/free-webinars/webinar24/webinar24.component';
// import { Webinar25Component } from './components/webinars/free-webinars/webinar25/webinar25.component';
// import { Webinar26Component } from './components/webinars/free-webinars/webinar26/webinar26.component';
// import { Webinar27Component } from './components/webinars/free-webinars/webinar27/webinar27.component';
// import { Webinar28Component } from './components/webinars/free-webinars/webinar28/webinar28.component';
// import { Webinar29Component } from './components/webinars/free-webinars/webinar29/webinar29.component';
// import { Webinar30Component } from './components/webinars/free-webinars/webinar30/webinar30.component';
import { CreateLeadComponent } from './taskManagement/components/pages/leads/create-lead/create-lead.component';
import { LeadListComponent } from './taskManagement/components/pages/leads/lead-list/lead-list.component';
// import { Webinar31Component } from './components/webinars/free-webinars/webinar31/webinar31.component';
// import { Webinar32Component } from './components/webinars/free-webinars/webinar32/webinar32.component';
import { Webinar33Component } from './components/webinars/free-webinars/webinar33/webinar33.component';
// import { Webinar34Component } from './components/webinars/free-webinars/webinar34/webinar34.component';
import { LeadDetailsComponent } from './taskManagement/components/pages/leads/lead-details/lead-details.component';
// import { Webinar35Component } from './components/webinars/free-webinars/webinar35/webinar35.component';
import { UpdateLeadStatusComponent } from './taskManagement/components/pages/leads/update-lead-status/update-lead-status.component';
import { UpdateLeadDetailsComponent } from './taskManagement/components/pages/leads/update-lead-details/update-lead-details.component';
import { GiveawayComponent } from './components/pages/giveaway/giveaway.component';
import { ImportLeadComponent } from './taskManagement/components/pages/leads/import-lead/import-lead.component';
// import { ComboWebinarComponent } from './components/webinars/free-webinars/combo-webinar/combo-webinar.component';
import { AssignLeadsComponent } from './taskManagement/components/pages/leads/assign-leads/assign-leads.component';
import { RegionalAwardsComponent } from './components/forms/regional-awards/regional-awards.component';
import { LreaRegistrationFormComponent } from './components/pages/lrea2025/forms/lrea-registration-form/lrea-registration-form.component';
import { SoftwareGiveawayComponent } from './components/forms/software-giveaway/software-giveaway.component';
import { Lrea2025HomePageComponent } from './components/pages/lrea2025/pages/lrea2025-home-page/lrea2025-home-page.component';
import { UpdateUserDetailsComponent } from './taskManagement/components/pages/users/update-user-details/update-user-details.component';
import { AssignTaskComponent } from './taskManagement/components/pages/tasks/assign-task/assign-task.component';
import { DemoTaskListComponent } from './taskManagement/components/pages/tasks/demo-task-list/demo-task-list.component';
import { TaskHistoryComponent } from './taskManagement/components/pages/tasks/task-history/task-history.component';
import { CouponCodeWebinarComponent } from './components/webinars/free-webinars/coupon-code-webinar/coupon-code-webinar.component';
import { StudentDocumentsComponent } from './components/forms/student-documents/student-documents.component';
import { GpisSeason2Component } from './components/pages/gpis-season2/gpis-season2.component';
import { Lrea2025VideosComponent } from './components/pages/lrea2025-videos/lrea2025-videos.component';
// import { WebinarOneComponent } from './components/webinars/paid-webinars/webinar-one/webinar-one.component';
import { DubaiComponent } from './components/pages/lrea2025/forms/dubai/dubai.component';
import { LeapCategory1Component } from './components/pages/lrea2025/pages/categories/leap-category1/leap-category1.component';
import { LeapCategory2Component } from './components/pages/lrea2025/pages/categories/leap-category2/leap-category2.component';
import { LeapCategory3Component } from './components/pages/lrea2025/pages/categories/leap-category3/leap-category3.component';
import { LeapCategory4Component } from './components/pages/lrea2025/pages/categories/leap-category4/leap-category4.component';
import { LeapCategory5Component } from './components/pages/lrea2025/pages/categories/leap-category5/leap-category5.component';
import { LeapCategory6Component } from './components/pages/lrea2025/pages/categories/leap-category6/leap-category6.component';
import { LeapCategory7Component } from './components/pages/lrea2025/pages/categories/leap-category7/leap-category7.component';
import { LeapCategory8Component } from './components/pages/lrea2025/pages/categories/leap-category8/leap-category8.component';
import { LeapCategory9Component } from './components/pages/lrea2025/pages/categories/leap-category9/leap-category9.component';
import { LeapCategory10Component } from './components/pages/lrea2025/pages/categories/leap-category10/leap-category10.component';
import { LeapCategory11Component } from './components/pages/lrea2025/pages/categories/leap-category11/leap-category11.component';
import { LeapCategory12Component } from './components/pages/lrea2025/pages/categories/leap-category12/leap-category12.component';
import { LeapCategory13Component } from './components/pages/lrea2025/pages/categories/leap-category13/leap-category13.component';
import { LeapCategory14Component } from './components/pages/lrea2025/pages/categories/leap-category14/leap-category14.component';
import { LeapCategory15Component } from './components/pages/lrea2025/pages/categories/leap-category15/leap-category15.component';
import { LeapCategory16Component } from './components/pages/lrea2025/pages/categories/leap-category16/leap-category16.component';
import { LeapCategory17Component } from './components/pages/lrea2025/pages/categories/leap-category17/leap-category17.component';
import { LeapCategory18Component } from './components/pages/lrea2025/pages/categories/leap-category18/leap-category18.component';
import { LeapCategory19Component } from './components/pages/lrea2025/pages/categories/leap-category19/leap-category19.component';
import { LeapCategory20Component } from './components/pages/lrea2025/pages/categories/leap-category20/leap-category20.component';
import { LeapCategory21Component } from './components/pages/lrea2025/pages/categories/leap-category21/leap-category21.component';
import { LeapCategory22Component } from './components/pages/lrea2025/pages/categories/leap-category22/leap-category22.component';
import { LeapCategory23Component } from './components/pages/lrea2025/pages/categories/leap-category23/leap-category23.component';
import { LeapCategory24Component } from './components/pages/lrea2025/pages/categories/leap-category24/leap-category24.component';
import { GoogleSignInComponent } from './components/forms/google-sign-in/google-sign-in.component';
import { Leap2026HomePageComponent } from './components/pages/leap2026/pages/leap2026-home-page/leap2026-home-page.component';
import { MembershipWebinar1Component } from './components/webinars/membership-webinars/webinars/membership-webinar1/membership-webinar1.component';
import { MemberEmailVerificationComponent } from './components/webinars/membership-webinars/member-email-verification/member-email-verification.component';
import { MemberEmailRegistrationComponent } from './components/webinars/membership-webinars/member-email-registration/member-email-registration.component';
import { EliteMembershipComponent } from './components/pages/elite-membership/elite-membership.component';
import { EliteMembershipEmailVerificationComponent } from './components/commom/elite-membership-email-verification/elite-membership-email-verification.component';
import { FreeWebinarRegistrationSuccessComponent } from './components/webinars/free-webinars/free-webinar-registration-success/free-webinar-registration-success.component';


// ROUTING CODE
// THE PATH IS THE URL
// THE COMPONENT WILL BE THE COMPONENT THAT WILL BE ACCESSED USING THE PATH/URL
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactusComponent },
  { path: 'digital-carnival', component: CarnivalComponent },
  { path: 'digital-carnival/vid-genius-ai', component: CarnivalVidGeniusComponent },
  { path: 'digital-carnival/activities', component: CarnivalActivitiesComponent },
  { path: 'uk-workready/:id', component: WorkreadyComponent },
  { path: 'uk-workready', component: WorkreadyComponent },
  { path: 'uk-workready/registration/success', component: MessageComponent },
  { path: 'uk-workready/registration/error', component: MessageComponent },
  { path: 'managed-global-interns', component: GlobalInternsComponent },
  { path: 'student-details', component: StudentDocumentsComponent },
  { path: 'student-details/success', component: MessageComponent },
  { path: 'student-details/error', component: MessageComponent },
  // { path: 'paid-webinar/registration', component: WebinarOneComponent },
  // { path: 'paid-webinar/email/verification', component: WebinarEmailVerificationComponent },
  // { path: 'events/registrations/pharmacy', component: GrahamScottComponent },
  // { path: 'events/registrations/pharmacy/success', component: WebinarRegistrationSuccessComponent }, 
  // { path: 'liac/2023/pune-invitees', component: PuneInviteesComponent },
  // { path: 'liac/2023/out-of-pune-invitees', component: OutOfPuneInviteesComponent },
  // { path: 'events/registrations/pre-placement-talk', component: GrahamScottComponent },
  // { path: 'events/registrations/uk-internship', component: GrahamScottComponent },
  { path: 'paid-webinar/email/registration/:tokenID', component: WebinarEmailRegistrationComponent }, 
  { path: 'whyus', component: WhyusComponent },
  // { path: 'global-resource-marketplace', component: ServicesV2Component },
  { path: 'global-resource-marketplace', component: GlobalResourceMarketplaceComponent },
  // { path: 'grm', component: GlobalResourceMarketplaceComponent },
  // { path: 'demo-projects-page', component: GlobalProjectsSolutionsComponent },
  { path: 'courses', component: LsdbCoursesComponent },
  // { path: 'coursesV2', component: CoursesV2Component },

  //
  // LIAC 2021 URL. MAKE THIS URL LIVE
  { path: 'liac/2021', component: LiacComponent },
  // 

  { path: 'conference_liac2021.html', component: LiacComponent },
  // { path: 'liac/2023', component: Liac2023Component },
  { path: 'events/registrations', component: RegistrationsComponent },
  { path: 'events.html', component: RegistrationsComponent },
  { path: 'events', component: RegistrationsComponent },
  { path: 'events.php', component: RegistrationsComponent },
  { path: 'webinars', component: WebinarsComponent },
  // { path: 'jobfair', component: JobfairComponent },

  // COURSES NEW URLs
  // { path: 'commerce', component: CommerceComponent },
  { path: 'iitp', component: IitpComponent },
  { path: 'iitp/register', component: IitpFormComponent },
  { path: 'iitp/verification/:id', component: IitpVerificationComponent },
  { path: 'iitp/register/success', component: MessageComponent },
  { path: 'iitp/register/error', component: MessageComponent },
  { path: 'iitp/success', component: IitpSuccessComponent },

  // { path: 'courses/arts', component: ArtsComponent },
  // { path: 'courses/business-administration', component: BusinessAdministrationComponent },
  // { path: 'courses/commerce', component: CommerceComponent },
  // { path: 'courses/finance', component: FinanceComponent },
  // { path: 'courses/human-resources', component: HumanResourcesComponent },
  // { path: 'courses/operations', component: OperationsComponent },
  // { path: 'courses/digital-marketing', component: DigitalMarketingComponent }, 

  // COURSES OLD URLs
  { path: 'courses/arts', component: ArtsV2Component },
  { path: 'courses/business-administration', component: BaV2Component },
  { path: 'courses/commerce', component: CommerceV2Component },
  { path: 'courses/finance', component: FinanceV2Component },
  { path: 'courses/human-resources', component: HrV2Component },
  { path: 'courses/operations', component: OperationsV2Component },
  { path: 'courses/digital-marketing', component: DmV2Component }, 

  { path: 'courses/arts-course-registration', component: ArtsRegistrationFormComponent },
  { path: 'courses/commerce-course-registration', component: CommerceRegistrationFormComponent },
  { path: 'courses/digital-marketing-course-registration', component: DigitalMarketingRegistrationFormComponent },
  { path: 'courses/business-administration-course-registration', component: BaRegistrationFormComponent },
  { path: 'courses/finance-course-registration', component: FinanceRegistrationFormComponent },
  { path: 'courses/hr-course-registration', component: HrRegistrationFormComponent },
  { path: 'courses/operations-course-registration', component: OperationsRegistrationFormComponent },
  // END OF COURSES OLD URLs
   
  { path: 'online-training-programmes', component: CoursesV2Component },
  { path: 'professional-in-digital-marketing', component: DmV2Component },
  { path: 'professional-in-digital-marketing/registration', component: DigitalMarketingRegistrationFormComponent },
  { path: 'digital-essentials-for-arts', component: ArtsV2Component },
  { path: 'digital-essentials-for-arts/registration', component: ArtsRegistrationFormComponent },
  { path: 'digital-essentials-for-business-administration', component: BaV2Component },
  { path: 'digital-essentials-for-business-administration/registration', component: BaRegistrationFormComponent },
  { path: 'business_administration_course_registration', component: BaRegistrationFormComponent },
  { path: 'digital-essentials-for-commerce', component: CommerceV2Component },
  { path: 'digital-essentials-for-commerce/registration', component: CommerceRegistrationFormComponent },
  { path: 'digital-essentials-for-finance', component: FinanceV2Component },
  { path: 'finance', component: FinanceV2Component },
  { path: 'digital-essentials-for-finance/registration', component: FinanceRegistrationFormComponent },
  { path: 'courses/finance-course-registration', component: FinanceRegistrationFormComponent },
  { path: 'digital-essentials-for-hr', component: HrV2Component },
  { path: 'digital-essentials-for-hr/registration', component: HrRegistrationFormComponent },
  { path: 'digital-essentials-for-business-operations', component: OperationsV2Component },
  { path: 'digital-essentials-for-business-operations/registration', component: OperationsRegistrationFormComponent },
  { path: 'express-your-interest', component: ExpressYourInterestComponent },
  { path: 'training-program-faqs', component: FaqComponent },
  // { path: 'online-training-programmes/registration/:tokenID', component: MessagesComponent },
  { path: 'online-training-programmes/registration/success', component: MessageComponent },
  { path: 'online-training-programmes/registration/error', component: MessageComponent },
  { path: 'online-training-programmes/verification/:token', component: CourseEmailVerificationComponent },
  { path: 'online-training-programmes/email/verification/success', component: MessageComponent },
  { path: 'online-training-programmes/email/verification/error', component: MessageComponent },
  { path: 'online-training-programmes/payment/:tokenID', component: CoursePaymentComponent },
  { path: 'online-training-programmes/registration/success/:tokenID', component: CourseRegistrationSuccessComponent },

  // COURSES PAGE
  // { path: 'courses/arts-course-registration', component: ArtsRegistrationFormComponent },
  // { path: 'courses/commerce-course-registration', component: CommerceRegistrationFormComponent },
  // { path: 'courses/digital-marketing-course-registration', component: DigitalMarketingRegistrationFormComponent },
  // { path: 'courses/business-administration-course-registration', component: BaRegistrationFormComponent },
  // { path: 'courses/finance-course-registration', component: FinanceRegistrationFormComponent },
  // { path: 'courses/hr-course-registration', component: HrRegistrationFormComponent },
  // { path: 'courses/operations-course-registration', component: OperationsRegistrationFormComponent },
  // { path: 'courses/express-your-interest', component: ExpressYourInterestComponent },
  // { path: 'course-registration/:tokenID', component: MessagesComponent },
  // { path: 'courses/faq', component: FaqComponent },
  // { path: 'course/registration/success', component: MessageComponent },
  // { path: 'course/registration/error', component: MessageComponent },
  // { path: 'course/verification/:token', component: CourseEmailVerificationComponent },
  // { path: 'course/email/verification/success', component: MessageComponent },
  // { path: 'course/email/verification/error', component: MessageComponent },
  // { path: 'course-payment/:tokenID', component: CoursePaymentComponent },
  // { path: 'course-registration-success/:tokenID', component: CourseRegistrationSuccessComponent },
  // END OF COURSES PAGE
  
  { path: 'go-digital-scholarship', component: ScholarshipProgramComponent },
  { path: 'go-digital-scholarship/college-registration', component: ScholarshipProgramCollegeRegistrationComponent },
  { path: 'go-digital-scholarship/college-faculty-registration', component: ScholarshipProgramCollegeFacultyRegistrationComponent },
  { path: 'go-digital-scholarship/student-registration', component: ScholarshipProgramStudentRegistrationComponent },
  { path: 'go-digital-scholarship/student-registration-success', component: StudentRegistrationSuccessComponent },
  { path: 'go-digital-scholarship/college-registration-success', component: CollegeRegistrationSuccessComponent },
  // { path: 'gpis', component: GpisComponent },
  { path: 'gpis/season/1', component: GpisComponent },
  { path: 'gpis/season/2', component: GpisSeason2Component },
  // { path: 'lsdb-great-people-interviews.php', component: GpisComponent },
  // { path: 'events', component: EventsComponent },
  { path: 'global-resource-marketplace-registration', component: MarketplaceFormComponent },
  { path: 'global-resource-marketplace-registration/success', component: MarketplaceSuccessComponent },
  { path: 'projects-and-solutions-registration', component: ProjectsAndSolutionsFormComponent },
  { path: 'projects-and-solutions-registration/success', component: ProjectsAndSolutionsSuccessComponent },
  { path: 'training-programmes-registration', component: TrainingProgrammesFormComponent },
  { path: 'training-programmes-registration/success', component: TrainingProgrammesSuccessComponent },
  { path: 'projects-and-solutions', component: GlobalProjectsSolutionsComponent },
  { path: 'training-programmes', component: TrainingProgrammesComponent },
  { path: 'membership', component: MembershipComponent },
  { path: 'membership/elite', component: EliteMembershipComponent },
  { path: 'membership/elite/success', component: MessageComponent },
  { path: 'membership/elite/error', component: MessageComponent },
  { path: 'membership/elite/payment', component: MessageComponent },
  { path: 'membership/elite/verification/:token', component: EliteMembershipEmailVerificationComponent },
  { path: 'associate.html', component: MembershipComponent },
  { path: 'enterprise', component: MembershipComponent },
  // { path: 'careers', component: CareersPageComponent },
  { path: 'past-webinars', component: PastEventsComponent },
  { path: 'expert-panel', component: ExpertsPanelComponent },
  { path: 'our-people', component: Section4Component },
  { path: 'patrons', component: Section1Component },
  { path: 'our-people/patrons', component: Section1Component },
  { path: 'our-people/associates', component: Section2Component },
  { path: 'our-people/experts-panel-and-brand-ambassadors', component: ExpertsPanelComponent },
  { path: 'experts-panel-and-brand-ambassadors', component: ExpertsPanelComponent },
  { path: 'our-people/partners', component: Section5Component },
  { path: 'our-people/representatives', component: Section3Component },
  { path: 'our-people/advisory-board-and-directors', component: Section4Component },
  { path: 'events/registrations/success', component: WebinarRegistrationSuccessComponent },
  { path: 'events/success', component: FreeWebinarRegistrationSuccessComponent },
  { path: 'events/verification/error', component: MessageComponent },
  { path: 'events/registrations/verification/:token', component: FreeWebinarEmailVerificationComponent },

  // PAST EVENTS URL
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-zambia', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-zambia/success', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-zambia/error', component: PastWebinarPageComponent },     
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda', component: PastWebinarPageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda/success', component: PastWebinarPageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda/error', component: PastWebinarPageComponent }, 
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kpb-hinduja', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kpb-hinduja/success', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kpb-hinduja/error', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards-for-georgia', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards-for-georgia/success', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards-for-georgia/error', component: PastWebinarPageComponent },  
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kpb-hinduja-mcom', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kpb-hinduja-mcom/success', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kpb-hinduja-mcom/error', component: PastWebinarPageComponent },      
  { path: 'events/registrations/dr-oleksandr-kholod', component: PastWebinarPageComponent },      
  { path: 'events/registrations/regional-education-awards', component: PastWebinarPageComponent },      
  { path: 'events/registrations/the-empowered-professional', component: PastWebinarPageComponent },          
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-nigeria', component: PastWebinarPageComponent },      
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards-for-tamil-nadu', component: PastWebinarPageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-lesotho', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/srm', component: PastWebinarPageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-rwanda', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/srinivasan-college-of-arts-and-science', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/egypt', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/africa-nazarene-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/universiti-malaysia-perlis', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/poland', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/international-islamic-university-chittagong', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/portucalense-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards-for-puducherry', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/taylor-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/jigme-namgyel-engineering-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/zewail-city-of-science-technology-and-innovation', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/sust', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/jashore-university-of-science-and-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/ifet', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/university-of-chittagong', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/nishitha-degree-college-autonomous', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/ismr', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/central-university-of-science-and-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/10-smart-tips-to-choosing-my-first-job-correctly', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/aravali-institute-of-technical-studies', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/university-of-social-and-media-culture', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/grigol-robakidze-univerity', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/satyam-institute-of-management-and-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/jawaharlal-nehru-technological-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/sandip-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/mmec', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/a-j-institute-of-management', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-zimbabwe/midlands-state-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/sri-gcsr-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/from-student-to-ceo', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/bandari-maritime-academy', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-tunisia/tek-up-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/symbiosis-skills-and-professional-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-lesotho/botho-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/manakula-vinayagar-institute-of-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/gandhi-institute-for-education-and-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/nehru-college-of-management', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/national-academy-of-defence-production', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/shivajirao-s-jondhle-college-of-engineering-and-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/jayarani-arts-and-science-college-for-women', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/hke-s-m-v-college-of-engineering', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/iicmr', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/university-of-nairobi', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/aristotle-pg-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/bharath-institute-of-higher-education-and-research', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kyrgyz-economic-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/khalsa-college-for-women', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/caucasus-international-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/from-idea-to-reality', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/ho-chi-minh-city-university-of-technology', component: PastWebinarPageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/kenya-methodist-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/international-institute-of-mass-media', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda/wiseman-business-management-institute', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/bapuji-institute-of-engineering-and-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-ethiopia/wachemo-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/strathmore-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/kaimosi-friends-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-cameroon/institute-shekina', component: PastWebinarPageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-south-africa/international-institute-of-creative-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/sdu-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/butwal-multiple-campus-tribhuvan-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda/artfield-institute-of-design', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/tharaka-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/master-your-career-in-9-steps', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda/wiseman/5-may-2025', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/cappadocia-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/ptva-institute-of-management', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/daffodil-international-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/vijay-institute-of-higher-education', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/university-of-puthisastra', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/central-university-of-himachal-pradesh', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-south-africa/gauteng-city-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-south-africa/international-institute-of-creative-technology', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-lesotho/katleho-technical-institute', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/shri-binzani-city-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/kenya-methodist-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/the-co-operative-university-of-kenya/23-may', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/universiti-malaya', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/university-of-ruhuna', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/kizito-training-centre-utawala', component: PastWebinarPageComponent },
  { path: 'events/registrations/key-skills-to-succeed-as-a-team-member-of-a-uk-employer', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/ozyegin-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/liceo-de-cagayan-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda/wiseman/29-may-2025', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-cameroon/ipad-institute-of-practical-accounts-and-database', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/lori-regional-state-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/university-of-porto', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/kinango-technical-and-vocational-college', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/institute-of-diplomacy-and-international-studies', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/gla-university', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-zimbabwe/zimbabwean-students', component: PastWebinarPageComponent },
  { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/faculty-of-applied-science-university-of-sri-jayewardenepura', component: PastWebinarPageComponent },
  { path: 'events/registrations/unlock-uk-opportunities-from-bangladesh', component: PastWebinarPageComponent },
  { path: 'events/registrations/future-proof-your-finance-career-master-essential-digital-and-ai-skills', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-mauritius', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-south-sudan', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-zimbabwe', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-south-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-cameroon', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-ghana', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-uganda', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-lesotho', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-reunion', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-mozambique', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-malawi', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-madagascar', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-namibia', component: PastWebinarPageComponent },
  { path: 'events/registrations/for-engineers-future-proof-your-career-digital-and-ai-skills', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-eswatini', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-botswana', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-tanzania', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-ethiopia', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-rwanda', component: PastWebinarPageComponent },
  { path: 'events/registrations/for-engineers-future-proof-your-career-digital-and-ai-skills/10-july-2025', component: PastWebinarPageComponent },
  { path: 'events/registrations/future-proof-your-hr-career-master-essential-digital-and-ai-skills', component: PastWebinarPageComponent },
  { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai/11-july-2025', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/connecting-african-talent-with-uk-opportunities-august8', component: PastWebinarPageComponent },
  { path: 'events/registrations/connecting-african-talent-with-uk-opportunities-august21', component: PastWebinarPageComponent },
  { path: 'events/registrations/global-networking-opportunities-and-linkedin-for-educationists', component: PastWebinarPageComponent },
  { path: 'events/registrations/explore-uk-opportunities-from-central-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/explore-uk-opportunities-from-east-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/explore-uk-opportunities-from-west-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/explore-uk-opportunities-from-south-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/explore-uk-opportunities-from-north-africa', component: PastWebinarPageComponent },
  { path: 'events/registrations/applying-ai-the-right-way-with-uk-certifications-and-internships', component: PastWebinarPageComponent },
  { path: 'events/registrations/digital-essentials-and-ai-foundation', component: PastWebinarPageComponent },
  { path: 'events/registrations/marketing-essentials-your-path-to-digital', component: MembershipWebinar1Component },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-kenya/kizito-training-centre-utawala', component: PastWebinarPageComponent },
  { path: 'events/registrations/globalising-your-institution', component: PastWebinarPageComponent },
  { path: 'events/registrations/monthly-elite-members-meeting-insights-and-opportunities', component: PastWebinarPageComponent },
    { path: 'events/registrations/scaling-up-digital-presence-and-attracting-clients-a-practical-guide-for-students', component: PastWebinarPageComponent },
  { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-your-country', component: PastWebinarPageComponent },
  { path: 'events/registrations/modern-manager-leading-people-with-purpose', component: PastWebinarPageComponent },
  { path: 'events/registrations/marketing-ai-transforming-modern-marketing-with-ai', component: PastWebinarPageComponent },
  { path: 'events/registrations/5th-monthly-elite-members-meeting-insights-and-opportunities', component: PastWebinarPageComponent },
  { path: 'events/registrations/6th-monthly-elite-members-meeting-insights-and-opportunities', component: PastWebinarPageComponent },
  { path: 'events/registrations/career-opportunities-with-lsdb-uk', component: PastWebinarPageComponent },
  { path: 'timer', component: WebinarTimerComponent },
  // { path: 'demo-webinar', component: WebinarRegistrationPageComponent },

  // LIVE EVENTS URL                  
  // { path: 'events/registrations/your-first-step-with-lsdb-towards-a-freelancing-or-entrepreneurial-journey', component: Webinar1Component },
  // { path: 'events/registrations/your-first-step-with-lsdb-towards-a-freelancing-or-entrepreneurial-journey/success', component: MessageComponent },
  // { path: 'events/registrations/your-first-step-with-lsdb-towards-a-freelancing-or-entrepreneurial-journey/error', component: MessageComponent },
  // { path: 'events/registrations/career-opportunities-with-lsdb-uk', component: Webinar4Component },
  // { path: 'events/registrations/career-opportunities-with-lsdb-uk/success', component: MessageComponent },
  // { path: 'events/registrations/career-opportunities-with-lsdb-uk/error', component: MessageComponent },
  { path: 'events/registrations/the-customer-centric-edge-a-two-step-executive-roadmap-to-defendable-market-leadership', component: Webinar5Component },
  { path: 'events/registrations/the-customer-centric-edge-a-two-step-executive-roadmap-to-defendable-market-leadership/success', component: MessageComponent },
  { path: 'events/registrations/the-customer-centric-edge-a-two-step-executive-roadmap-to-defendable-market-leadership/error', component: MessageComponent },
  // { path: 'events/registrations/marketing-essentials-your-path-to-digital', component: Webinar6Component },
  // { path: 'events/registrations/marketing-essentials-your-path-to-digital/success', component: MessageComponent },
  // { path: 'events/registrations/marketing-essentials-your-path-to-digital/error', component: MessageComponent },
  // { path: 'events/registrations/marketing-ai-transforming-modern-marketing-with-ai', component: Webinar7Component },
  // { path: 'events/registrations/marketing-ai-transforming-modern-marketing-with-ai/success', component: MessageComponent },
  // { path: 'events/registrations/marketing-ai-transforming-modern-marketing-with-ai/error', component: MessageComponent },

  // MEMBERSHIP WEBINAR
  // { path: 'events/registrations/digital-essentials-and-ai-foundation', component: MembershipWebinar1Component },
  // { path: 'events/registrations/digital-essentials-and-ai-foundation/verification/:token', component: MemberEmailVerificationComponent },
  // { path: 'events/registrations/digital-essentials-and-ai-foundation/success', component: MessageComponent },
  // { path: 'events/registrations/digital-essentials-and-ai-foundation/error', component: MessageComponent },
  // { path: 'events/registrations/digital-essentials-and-ai-foundation/registration/success', component: WebinarRegistrationSuccessComponent },
  // { path: 'events/registrations/digital-essentials-and-ai-foundation/registration/error', component: MessageComponent },
  // { path: 'events/registrations/digital-essentials-and-ai-foundation/payment', component: MessageComponent },

  // DEMO URL FOR COUPON CODE WEBINAR
  { path: 'events/registrations/practical-leadership-masterclass-the-modern-manager-leading-people-with-purpose', component: CouponCodeWebinarComponent },
{ path: 'events/registrations/practical-leadership-masterclass-the-modern-manager-leading-people-with-purpose/success', component: WebinarRegistrationSuccessComponent },
{ path: 'events/registrations/practical-leadership-masterclass-the-modern-manager-leading-people-with-purpose/error', component: MessageComponent },

{ path: 'events/registrations/practical-leadership-masterclass-the-modern-manager-leading-people-with-purpose/verification/:token', component: WebinarEmailVerificationComponent },
{ path: 'events/registrations/practical-leadership-masterclass-the-modern-manager-leading-people-with-purpose/payment/:token', component: WebinarPaymentComponent },
{ path: 'events/registrations/practical-leadership-masterclass-the-modern-manager-leading-people-with-purpose/payment-success/:token', component: WebinarEmailRegistrationComponent },

  // { path: 'events/registrations/master-your-career-in-9-steps', component: ComboWebinarComponent },
  // { path: 'events/registrations/master-your-career-in-9-steps/success', component: MessageComponent },
  // { path: 'events/registrations/master-your-career-in-9-steps/error', component: MessageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-tanzania', component: Webinar10Component },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-tanzania/success', component: MessageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-tanzania/error', component: MessageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-botswana', component: Webinar11Component },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-botswana/success', component: MessageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-botswana/error', component: MessageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-eswatini', component: Webinar12Component },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-eswatini/success', component: MessageComponent },
  // { path: 'events/registrations/accessing-uk-opportunities-effortlessly-from-eswatini/error', component: MessageComponent },
  // { path: 'events/registrations/future-proof-your-hr-career-master-essential-digital-and-ai-skills', component: Webinar17Component },
  // { path: 'events/registrations/future-proof-your-hr-career-master-essential-digital-and-ai-skills/success', component: MessageComponent },
  // { path: 'events/registrations/future-proof-your-hr-career-master-essential-digital-and-ai-skills/error', component: MessageComponent },
  // { path: 'events/registrations/for-engineers-future-proof-your-career-digital-and-ai-skills', component: Webinar24Component },
  // { path: 'events/registrations/for-engineers-future-proof-your-career-digital-and-ai-skills/success', component: MessageComponent },
  // { path: 'events/registrations/for-engineers-future-proof-your-career-digital-and-ai-skills/error', component: MessageComponent },
  // { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai', component: Webinar29Component },
  // { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai/success', component: MessageComponent },
  // { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai/error', component: MessageComponent },
  // { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai/11-july-2025', component: Webinar27Component },
  // { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai/11-july-2025/success', component: MessageComponent },
  // { path: 'events/registrations/smart-job-options-for-undergraduates-digital-and-ai/11-july-2025/error', component: MessageComponent },
  // { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kangeyam-institute-of-technology', component: Webinar32Component },
  // { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kangeyam-institute-of-technology/success', component: MessageComponent },
  // { path: 'events/registrations/easy-steps-to-powerful-careers-from-2025-onwards/kangeyam-institute-of-technology/error', component: MessageComponent },

  // LIAC 2024 URLS
  // { path: 'liac/2024', component: Liac2024homepageComponent },

  // 
  // IN CASE IF YOU WANT TO MAKE THIS PAGE LIVE, THEN UNCOMMENT THESE URLS
  { path: 'liac/2024', component: DemoComponent },
  // { path: 'liac/2024/awards', component: Liac2024awardsComponent },
  // { path: 'liac/2024/awards/success', component: MessageComponent },
  // { path: 'liac/2024/awards/error', component: MessageComponent },  
  // { path: 'liac/2024/awards/verification/:token', component: AwardsEmailVerificationComponent },
  // { path: 'liac/2024/awards/registration/success', component: SuccessComponent },
  // { path: 'liac/2024/attendee', component: Liac2024attendeeComponent },
  // { path: 'liac/2024/attendee/success', component: MessageComponent },
  // { path: 'liac/2024/attendee/error', component: MessageComponent },  
  // { path: 'liac/2024/attendee/verification/:token', component: AttendeeEmailVerificationComponent },
  // { path: 'liac/2024/attendee/registration/success', component: SuccessComponent },  
  // { path: 'liac/2024/attendee/registration/payment', component: MessageComponent },  
  // { path: 'liac/2024/speaker', component:  Liac2024speakerComponent},
  // { path: 'liac/2024/speaker/success', component: MessageComponent },
  // { path: 'liac/2024/speaker/error', component: MessageComponent },  
  // { path: 'liac/2024/speaker/verification/:token', component: SpeakerEmailVerificationComponent },
  // { path: 'liac/2024/speaker/registration/success', component: SuccessComponent },  
  // { path: 'liac/2024/speaker/registration/payment', component: MessageComponent },    
  // { path: 'liac/2024/expo', component: ExpoComponent },
  // { path: 'liac/2024/expo/registration/success', component: MessageComponent },
  // { path: 'liac/2024/expo/registration/error', component: MessageComponent },
  // { path: 'liac/2024/expo/verification/:token', component: ExhibitionEmailVerificationComponent },
  // { path: 'liac/2024/expo/login', component: LoginComponent },
  // { path: 'liac/2024/expo/registration', component: ExpoComponent },
  // { path: 'liac/2024/expo/payment/:tokenID', component: PaymentComponent },
  // { path: 'liac/2024/expo-stands', component: ExhibitionHomeComponent },  
  // END OF LIAC 2024 URLS
  // 

  // { path: 'liac/2024/attendee', component: AttendeeMessageComponent },
  // { path: 'liac/2024/attendee/success', component: AttendeeMessageComponent },
  // { path: 'liac/2024/attendee/error', component: AttendeeMessageComponent },  
  // { path: 'liac/2024/attendee/verification/:token', component: AttendeeMessageComponent },
  // { path: 'liac/2024/attendee/registration/success', component: AttendeeMessageComponent },  
  // { path: 'liac/2024/attendee/registration/payment', component: AttendeeMessageComponent },  
  // { path: 'liac/2024/speaker', component:  SpeakerMessageComponent},
  // { path: 'liac/2024/speaker/success', component: SpeakerMessageComponent },
  // { path: 'liac/2024/speaker/error', component: SpeakerMessageComponent },  
  // { path: 'liac/2024/speaker/verification/:token', component: SpeakerMessageComponent },
  // { path: 'liac/2024/speaker/registration/success', component: SpeakerMessageComponent },  
  // { path: 'liac/2024/speaker/registration/payment', component: SpeakerMessageComponent },    
  // { path: 'liac/2024/page-demo', component: DemoComponent },
  // { path: 'liac/2024/awards', component: AwardMessageComponent },
  // { path: 'liac/2024/awards/success', component: AwardMessageComponent },
  // { path: 'liac/2024/awards/error', component: AwardMessageComponent },  
  // { path: 'liac/2024/awards/verification/:token', component: AwardMessageComponent },
  // { path: 'liac/2024/awards/registration/success', component: AwardMessageComponent },
  // { path: 'liac/2024/expo', component: ExpoMessageComponent },
  // { path: 'liac/2024/expo/registration/success', component: ExpoMessageComponent },
  // { path: 'liac/2024/expo/registration/error', component: ExpoMessageComponent },
  // { path: 'liac/2024/expo/verification/:token', component: ExpoMessageComponent },
  // { path: 'liac/2024/expo/login', component: LoginComponent },
  // { path: 'liac/2024/expo/registration', component: ExpoMessageComponent },
  // { path: 'liac/2024/expo-stands', component: ExpoMessageComponent },
  // { path: 'liac/2024/expo/forgot-password/email', component: ExpoMessageComponent },  
  // { path: 'liac/2024/expo/data', component: DetailsComponent },
  // { path: 'liac/2024/expo/data/success', component: MessageComponent },
  // { path: 'liac/2024/expo/data/error', component: MessageComponent },  
  // { path: 'liac/2024/expo/login', component: LoginComponent },
  // { path: 'liac/2024/expo/forgot-password/email', component: EmailFormComponent },
  // { path: 'liac/2024/expo/forgot-password/password', component: PasswordFormComponent },
  // { path: 'liac/2024/expo/forgot-password/success', component: MessageComponent },
  // { path: 'liac/2024/expo/forgot-password/error', component: MessageComponent },  

  // { path: 'liac', component: DemoComponent },  
  // URLS for demo purpose
  { path: 'liac/2024/expo/details/:id', component: ExhibitionDetailsComponent },
  { path: 'demo/expo-stands', component: ExhibitionHomeComponent },
  // Members list path 
  {path: 'expo/members', component:MembersListComponent},

  { path: 'liac/2024/live', component: LivePageComponent },
  // END OF LIAC 2024 URLS

  // LREA URLs
  { path: 'lrea', component: LreaHomePageComponent },
  // { path: 'leap/2025demo', component: Leap2026HomePageComponent },
  { path: 'lrea/form', component: RegionalAwardsComponent },
  { path: 'leap/2025form', component: LreaRegistrationFormComponent },
  { path: 'lrea/form/:tokenID', component: MessagesComponent },
  { path: 'lrea/success', component: MessageComponent },
  { path: 'lrea/error', component: MessageComponent },
  { path: 'lrea/collaboration/verification/:token', component: LreaEmailVerificationComponent },
  { path: 'lrea/awards/young-researcher-of-the-year', component: Category1Component },
  { path: 'lrea/awards/young-faculty-of-the-year', component: Category2Component },
  { path: 'lrea/awards/best-faculty-of-the-year', component: Category3Component },
  { path: 'lrea/awards/teaching-excellency', component: Category4Component },
  { path: 'lrea/awards/most-innovative-leadership', component: Category5Component },
  { path: 'lrea/awards/entrepreneur-of-the-year', component: Category6Component },
  { path: 'lrea/awards/valuable-contribution-to-the-education-industry', component: Category7Component },
  { path: 'lrea/awards/valuable-social-impact', component: Category8Component },
  { path: 'lrea/awards/principal-dean-of-the-year', component: Category9Component },
  { path: 'lrea/awards/women-leadership-in-education', component: Category10Component },
  { path: 'lrea/awards/lifetime-achievement', component: Category11Component },
  { path: 'lrea/awards/young-and-promising-organisation-of-the-year', component: Category12Component },
  { path: 'lrea/awards/offering-value-added-certifications', component: Category13Component },
  { path: 'lrea/awards/innovation-in-global-collaborative-learning', component: Category14Component },
  { path: 'lrea/awards/industry-academia-collaboration-for-creating-employability-and-entrepreneurship', component: Category15Component },
  { path: 'lrea/awards/best-institute-college-offering-online-learning', component: Category16Component },
  { path: 'lrea/awards/best-skills-learning-and-development-institute-college', component: Category17Component },
  { path: 'lrea/awards/most-innovative-and-committed-college-institute-of-the-year', component: Category18Component },
  // END OF LREA URLs

  // LREA 2025 URLs
  { path: 'leap/2025', component: Lrea2025HomePageComponent },
  { path: 'leap/2025/success', component: MessageComponent },
  { path: 'leap/2025/already-registered', component: MessageComponent },
  { path: 'leap/2025/system', component: MessageComponent },
  { path: 'leap/2025/mail', component: MessageComponent },
  { path: 'leap/2025/unauthorized-access', component: MessageComponent },
  // { path: 'leap/2025/interview-videos', component: Lrea2025VideosComponent },
  { path: 'leap/2025/dubai', component: DubaiComponent },
  { path: 'leap/2025/dubai/success', component: MessageComponent },
  { path: 'leap/2025/dubai/error', component: MessageComponent },
  { path: 'leap/2025/category/young-and-promising-organisation-of-the-year', component: LeapCategory1Component },
  { path: 'leap/2025/category/offering-value-added-certifications', component: LeapCategory2Component },
  { path: 'leap/2025/category/innovation-in-global-collaborative-learning', component: LeapCategory3Component },
  { path: 'leap/2025/category/industry-academia-collaboration-for-creating-employability-and-entrepreneurship', component: LeapCategory4Component },
  { path: 'leap/2025/category/excellence-in-blended-and-online-learning-education-institute', component: LeapCategory5Component },
  { path: 'leap/2025/category/excellence-in-skills-learning-and-development-institute', component: LeapCategory6Component },
  { path: 'leap/2025/category/most-innovative-and-committed-institute-of-the-year', component: LeapCategory7Component },
  { path: 'leap/2025/category/most-distinguished-institute-of-the-year', component: LeapCategory8Component },
  { path: 'leap/2025/category/outstanding-institute-for-academic-excellence', component: LeapCategory9Component },
  { path: 'leap/2025/category/excellence-in-vocational-training', component: LeapCategory10Component },
  { path: 'leap/2025/category/vice-chancellor-of-the-year', component: LeapCategory11Component },
  { path: 'leap/2025/category/registrar-of-the-year', component: LeapCategory12Component },
  { path: 'leap/2025/category/director-of-the-year', component: LeapCategory13Component },
  { path: 'leap/2025/category/principal-of-the-year', component: LeapCategory14Component },
  { path: 'leap/2025/category/lifetime-achievement', component: LeapCategory15Component },
  { path: 'leap/2025/category/young-researcher-of-the-year', component: LeapCategory16Component },
  { path: 'leap/2025/category/young-faculty-of-the-year', component: LeapCategory17Component },
  { path: 'leap/2025/category/faculty-of-the-year', component: LeapCategory18Component },
  { path: 'leap/2025/category/entrepreneur-of-the-year', component: LeapCategory19Component },
  { path: 'leap/2025/category/valuable-contribution-to-the-education-industry', component: LeapCategory20Component },
  { path: 'leap/2025/category/award-for-valuable-social-impact', component: LeapCategory21Component },
  { path: 'leap/2025/category/women-leadership-in-education', component: LeapCategory22Component },
  { path: 'leap/2025/category/training-and-placement-officer-of-the-year', component: LeapCategory23Component },
  { path: 'leap/2025/category/international-relations-officer-of-the-year', component: LeapCategory24Component },

  // LEAP 2026 URLs
  { path: 'leap/2026', component: Leap2026HomePageComponent },
  { path: 'leap/2026/success', component: MessageComponent },
  { path: 'leap/2026/already-registered', component: MessageComponent },
  { path: 'leap/2026/system', component: MessageComponent },
  { path: 'leap/2026/mail', component: MessageComponent },
  { path: 'leap/2026/unauthorized-access', component: MessageComponent },

  // JRT URLs
  { path: 'jrt', component: JrtHomeComponent },
  { path: 'jrt/student/registration', component: JrtStudentComponent },
  { path: 'jrt/student/registration/verification', component: MessageComponent },
  { path: 'jrt/student/registration/success', component: JrtStudentSuccessComponent },
  { path: 'jrt/student/registration/error', component: MessageComponent },
  { path: 'jrt/student/verification/:token', component: JrtStudentEmailVerificationComponent },
  { path: 'jrt/college/faculty/registration', component: JrtCollegeFacultyComponent },
  { path: 'jrt/college/registration', component: JrtCollegeComponent },
  { path: 'jrt/college/registration/error', component: MessageComponent },
  { path: 'jrt/college/registration/verification/error', component: MessageComponent },
  { path: 'jrt/college/registration/success', component: JrtCollegeSuccessComponent },
  { path: 'jrt/college/verification/:token', component: JrtStudentEmailVerificationComponent },
  // END OF JRT URLs

  { path: 'sat', component: ScholarshipFormComponent },
  { path: 'sat/registration/success', component: ScholarshipMessageComponent },
  { path: 'sat/registration/error', component: MessageComponent },
  { path: 'sat/verification/:token', component: ScholarshipFormVerificationComponent },
  { path: 'sat/success', component: ScholarshipSuccessComponent },
  { path: 'sat/error', component: MessageComponent },

  // GOOGLE AUTHENTICATION
  { path: 'google', component: GoogleSignInComponent },

  // TASK MANAGEMENT URLS
  { path: 'taskManagement', component: TmLoginComponent },
  { path: 'taskManagement/forgot-password', component: TmForgotPasswordComponent },
  { path: 'taskManagement/tasks/list', component: DemoTaskListComponent },
  { path: 'taskManagement/tasks/create', component: CreateTaskComponent },
  { path: 'taskManagement/task/assign', component: AssignTaskComponent },
  { path: 'taskManagement/task/details/:id', component: TaskDetailsComponent },
  { path: 'taskManagement/task/update/:id', component: UpdateTaskComponent },
  { path: 'taskManagement/task/status', component: UpdateTaskStatusComponent },
  { path: 'taskManagement/task/history/:id', component: TaskHistoryComponent },
  { path: 'taskManagement/project/assign', component: AssignProjectComponent },
  { path: 'taskManagement/project/create', component: CreateProjectComponent },
  { path: 'taskManagement/project/task/list/:id', component: TaskListForProjectComponent },
  { path: 'taskManagement/projects/list', component: ProjectsListComponent },
  { path: 'taskManagement/project/details/:id', component: ProjectDetailsComponent },
  { path: 'taskManagement/project/update/:id', component: UpdateProjectComponent },
  { path: 'taskManagement/project/tasks/:id', component: ProjectTasksComponent },
  { path: 'taskManagement/user/create', component: CreateUserComponent },
  { path: 'taskManagement/user/update/:id', component: UpdateUserDetailsComponent },
  { path: 'taskManagement/users/list', component: UsersListComponent },
  { path: 'taskManagement/user/details/:id', component: UserDetailsComponent },
  { path: 'taskManagement/user/tasks/:id', component: UserTasksComponent },
  { path: 'taskManagement/dashboard', component: DashboardComponent },
  { path: 'taskManagement/lead/create', component: CreateLeadComponent },
  { path: 'taskManagement/lead/list', component: LeadListComponent },
  { path: 'taskManagement/lead/details/:id', component: LeadDetailsComponent },
  { path: 'taskManagement/lead/status', component: UpdateLeadStatusComponent },
  { path: 'taskManagement/lead/update/:id', component: UpdateLeadDetailsComponent },
  { path: 'taskManagement/lead/import', component: ImportLeadComponent },
  { path: 'taskManagement/lead/assign', component: AssignLeadsComponent },
  // END OF TASK MANAGEMENT URLS

  // TASK MANAGEMENT DEMO URLS
  { path: 'taskManagement/demo/tasks/list', component: DemoTaskListComponent },

  //Giveaway registration
  { path: 'idea-to-reality-giveaways', component:GiveawayComponent},
  { path: 'software-idea-to-reality-giveaways', component:SoftwareGiveawayComponent},
  { path: 'message', component: MessageComponent},

  { path: 'privacy-policy', component: PrivacyPolicyComponent },
  { path: 'terms-and-conditions', component: TermsAndConditionsComponent },
  // { path: 'dm', component: DirectMessageComponent },
  { path: '404', component: NotFoundComponent },
  { path: '**', redirectTo: '/404' }
];
// END OF ROUTING CODE

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'disabled', useHash: false, anchorScrolling: 'enabled' } )],
  exports: [RouterModule],
  providers: [
    {provide : LocationStrategy , useClass: PathLocationStrategy}
  ],
})
export class AppRoutingModule { }
