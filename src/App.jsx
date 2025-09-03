import { BrowserRouter as Router, Routes, Route } from "react-router";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/SrollToTop";
import Home from "./pages/Dashboard/Home";
import ReportAdd from "./pages/Report/ReportAdd";
import ReportView from "./pages/Report/ReportView";
import FormView from "./pages/Report/FormView";
import UserAdd from "./pages/User/UserAdd";
import UserList from "./pages/User/UserList";
import UserView from "./pages/User/UserView";
import BaggingCakeOutputReport from "./pages/Report/FormTable/BaggingCakeOutputReport";
import BlockOffOutputReport from "./pages/Report/FormTable/BlockOffOutputReport";
import CeklisControlAreaProduksi from "./pages/Report/FormTable/CeklisControlAreaProduksi";
import CleaningOutputReport from "./pages/Report/FormTable/CleaningOutputReport";
import CocoaCakeDumpingRecord from "./pages/Report/FormTable/CocoaCakeDumpingRecord";
import CocoaPowderOutputReport from "./pages/Report/FormTable/CocoaPowderOutputReport";
import DeodorizingObservationReport from "./pages/Report/FormTable/DeodorizingObservationReport";
import DeodorizingOutputReport from "./pages/Report/FormTable/DeodorizingOutputReport";
import DryingOutputReport from "./pages/Report/FormTable/DryingOutputReport";
import FilterButterPolishingPressing from "./pages/Report/FormTable/FilterButterPolishingPressing";
import GrindingSectionReport from "./pages/Report/FormTable/GrindingSectionReport";
import LayoutMonitoringGlassAcrylic from "./pages/Report/FormTable/LayoutMonitoringGlassAcrylic";
import MetalCatcherTempering from "./pages/Report/FormTable/MetalCatcherTempering";
import MetalDetector from "./pages/Report/FormTable/MetalDetector";
import MonitoringGlass from "./pages/Report/FormTable/MonitoringGlass";
import MonitoringTemperaturRH from "./pages/Report/FormTable/MonitoringTemperaturRH";
import OPRD from "./pages/Report/FormTable/OPRD";
import OPRP from "./pages/Report/FormTable/OPRP";
import PolishingFilterBlockOff from "./pages/Report/FormTable/PolishingFilterBlockOff";
import PowderPlantObservationReport from "./pages/Report/FormTable/PowderPlantObservationReport";
import PressingMonitoringCycle from "./pages/Report/FormTable/PressingMonitoringCycle";
import ProcessRoasting from "./pages/Report/FormTable/ProcessRoasting";
import RoastingSectionReport from "./pages/Report/FormTable/RoastingSectionReport";
import TemperingAasted from "./pages/Report/FormTable/TemperingAasted";
import VerifikasiCCP from "./pages/Report/FormTable/VerifikasiCCP";
import WeighingVerification from "./pages/Report/FormTable/WeighingVerification";
import WinnowingOutputReport from "./pages/Report/FormTable/WinnowingOutputReport";

function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Home />} />
            <Route path="/report-view" element={<ReportView />} />
            <Route path="/report-create" element={<ReportAdd />} />
            <Route path="/form-view" element={<FormView />} />
            <Route path="/user-add" element={<UserAdd />} />
            <Route path="/user-list" element={<UserList />} />
            <Route path="/user-view" element={<UserView />} />
            <Route path="/setting" element={<Home />} />
            <Route
              path="/form-bagging-cake-output-report"
              element={<BaggingCakeOutputReport />}
            />
            <Route
              path="/form-block-off-output-report"
              element={<BlockOffOutputReport />}
            />
            <Route
              path="/form-ceklis-control-area-produksi"
              element={<CeklisControlAreaProduksi />}
            />
            <Route
              path="/form-cleaning-output-report"
              element={<CleaningOutputReport />}
            />
            <Route
              path="/form-cocoa-cake-dumping-record"
              element={<CocoaCakeDumpingRecord />}
            />
            <Route
              path="/form-cocoa-powder-output-report"
              element={<CocoaPowderOutputReport />}
            />
            <Route
              path="/form-deodorizing-observation-report"
              element={<DeodorizingObservationReport />}
            />
            <Route
              path="/form-deodorizing-output-report"
              element={<DeodorizingOutputReport />}
            />
            <Route
              path="/form-drying-output-report"
              element={<DryingOutputReport />}
            />
            <Route
              path="/form-filter-butter-polishing-pressing"
              element={<FilterButterPolishingPressing />}
            />
            <Route
              path="/form-grinding-section-report"
              element={<GrindingSectionReport />}
            />
            <Route
              path="/form-layout-monitoring-glass-acrylic"
              element={<LayoutMonitoringGlassAcrylic />}
            />
            <Route
              path="/form-metal-catcher-tempering"
              element={<MetalCatcherTempering />}
            />
            <Route path="/form-metal-detector" element={<MetalDetector />} />
            <Route
              path="/form-monitoring-glass"
              element={<MonitoringGlass />}
            />
            <Route
              path="/form-monitoring-temperatur-rh"
              element={<MonitoringTemperaturRH />}
            />
            <Route path="/form-oprd" element={<OPRD />} />
            <Route path="/form-oprp" element={<OPRP />} />
            <Route
              path="/form-polishing-filter-block-off"
              element={<PolishingFilterBlockOff />}
            />
            <Route
              path="/form-powder-plant-observation-report"
              element={<PowderPlantObservationReport />}
            />
            <Route
              path="/form-pressing-monitoring-cycle"
              element={<PressingMonitoringCycle />}
            />
            <Route
              path="/form-process-roasting"
              element={<ProcessRoasting />}
            />
            <Route
              path="/form-roasting-section-report"
              element={<RoastingSectionReport />}
            />
            <Route
              path="/form-tempering-aasted"
              element={<TemperingAasted />}
            />
            <Route path="/form-verifikasi-ccp" element={<VerifikasiCCP />} />
            <Route
              path="/form-weighing-verification"
              element={<WeighingVerification />}
            />
            <Route
              path="/form-winnowing-output-report"
              element={<WinnowingOutputReport />}
            />
          </Route>
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
