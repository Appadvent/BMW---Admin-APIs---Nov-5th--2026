import React, { useEffect, useState } from "react";
import {
  Modal,
  Upload,
  Button,
  Alert,
  Tag,
  Table,
  Tooltip,
  Collapse,
  message,
  Space,
} from "antd";
import {
  UploadCloud,
  FileSpreadsheet,
  Download,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  MinusCircle,
} from "lucide-react";
import { categoryService, productService } from "../../services/api";

interface BulkUploadResult {
  totalRows: number;
  created: number;
  updated: number;
  unchanged: number;
  failed: number;
  errors: Array<{ row: number; title: string; error: string }>;
}

interface BulkUploadModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onDownloadSample: (format: "xlsx" | "csv") => void;
}

const COLUMN_GUIDE = [
  { name: "id", required: false, note: "Optional. Filled in exports to update existing products even if title changes; leave blank for new products." },
  { name: "title", required: true, note: "Required. Unique product title." },
  { name: "description", required: true, note: "Required. Product description text or HTML." },
  { name: "categoryId", required: false, note: "Optional real Category ID (copy from Category List or below)." },
  { name: "make", required: false, note: "Brand (BMW, MERCEDES-BENZ, AUDI, RANGE ROVER, TOYOTA)." },
  { name: "model", required: false, note: "Model / Chassis (e.g. G20, Prado, W205)." },
  { name: "yearRange", required: false, note: "Model years (e.g. 2018-2021)." },
  { name: "oemNumber", required: false, note: "OEM part number(s)." },
  { name: "position", required: false, note: "Mounting position (Front, Rear, Front Left, etc.)." },
  { name: "condition", required: false, note: "Condition (OEM Replacement, OEM Full Assembly, etc.)." },
  { name: "finish", required: false, note: "Finish / trim (Primed, To be painted, Gloss Black, etc.)." },
  { name: "price", required: false, note: "Numeric price (leave blank for Inquire)." },
  { name: "tag", required: false, note: "Badge/tag (Featured, Best Seller, New, Full LED, etc.)." },
  { name: "image", required: false, note: "Public Image URL (https://... or /...)." },
  { name: "specifications", required: false, note: 'Format: "Name: Value | Name2: Value2" or JSON array.' },
];

export const BulkUploadModal: React.FC<BulkUploadModalProps> = ({
  open,
  onClose,
  onSuccess,
  onDownloadSample,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<BulkUploadResult | null>(null);
  const [categories, setCategories] = useState<Array<{ id: number; name: string }>>([]);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    categoryService
      .getCategories()
      .then((res) => {
        if (Array.isArray(res?.data)) {
          setCategories(res.data.map((c: any) => ({ id: c.id, name: c.name })));
        }
      })
      .catch(() => {});
  }, [open]);

  const handleCopyId = async (id: number) => {
    try {
      await navigator.clipboard.writeText(String(id));
      setCopiedId(id);
      message.success(`Copied Category ID: ${id}`);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      message.error("Failed to copy Category ID");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      message.warning("Please select an Excel (.xlsx, .xls) or CSV (.csv) file first.");
      return;
    }

    setUploading(true);
    setResult(null);
    try {
      const response = await productService.bulkUploadProducts(selectedFile);
      if (response?.success && response?.data) {
        setResult(response.data);
        message.success(response.message || "Bulk upload processed.");
        if ((response.data.created || 0) > 0 || (response.data.updated || 0) > 0) {
          onSuccess();
        }
      } else {
        message.error(response?.message || "Bulk upload failed.");
      }
    } catch (error: any) {
      message.error(error?.response?.data?.message || "Failed to upload spreadsheet.");
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    if (uploading) return;
    setSelectedFile(null);
    setResult(null);
    onClose();
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      width={780}
      destroyOnClose
      title={
        <div className="flex items-center gap-2.5">
          <span className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
            <FileSpreadsheet size={20} />
          </span>
          <div>
            <div className="text-base font-bold text-gray-900">
              Bulk Upload Products (Excel / CSV)
            </div>
            <div className="text-xs text-gray-500 font-normal">
              Upload new products or re-upload exported sheets to update changed rows without creating duplicates.
            </div>
          </div>
        </div>
      }
      footer={[
        <Button key="close" onClick={handleClose} disabled={uploading}>
          Close
        </Button>,
        <Button
          key="submit"
          type="primary"
          loading={uploading}
          disabled={!selectedFile}
          onClick={handleUpload}
          icon={<UploadCloud size={16} />}
          className="bg-indigo-600 hover:bg-indigo-500 inline-flex items-center gap-1.5"
        >
          {uploading ? "Processing..." : "Upload & Sync Products"}
        </Button>,
      ]}
    >
      <div className="space-y-4 mt-3">
        <Alert
          type="info"
          showIcon
          message="Smart Sync & Data Safety"
          description={
            <span className="text-xs text-gray-700">
              Existing products matched by <strong>id</strong> or <strong>title</strong> are only updated if fields changed; unchanged rows are skipped automatically. Existing features and MinIO images are preserved if optional media cells are left blank.
            </span>
          }
        />

        {/* Quick Sample Download */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3">
          <span className="text-xs font-medium text-slate-700">
            Need the exact spreadsheet format?
          </span>
          <Space size="small">
            <Button
              size="small"
              icon={<Download size={13} />}
              onClick={() => onDownloadSample("xlsx")}
              className="inline-flex items-center gap-1"
            >
              Sample Excel (.xlsx)
            </Button>
            <Button
              size="small"
              icon={<Download size={13} />}
              onClick={() => onDownloadSample("csv")}
              className="inline-flex items-center gap-1"
            >
              Sample CSV (.csv)
            </Button>
          </Space>
        </div>

        {/* Category ID Quick Copy Reference */}
        {categories.length > 0 && (
          <div className="bg-purple-50/50 border border-purple-200/80 rounded-xl p-3">
            <div className="text-xs font-semibold text-purple-900 mb-2">
              Real Category IDs (click any tag to copy for categoryId column):
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              {categories.map((cat) => (
                <Tooltip key={cat.id} title={`Click to copy ID: ${cat.id}`}>
                  <Tag
                    color={copiedId === cat.id ? "green" : "purple"}
                    onClick={() => handleCopyId(cat.id)}
                    className="cursor-pointer inline-flex items-center gap-1 px-2 py-0.5 text-xs select-none"
                  >
                    <span className="font-bold">#{cat.id}</span>
                    <span>{cat.name}</span>
                    {copiedId === cat.id ? <Check size={11} /> : <Copy size={11} />}
                  </Tag>
                </Tooltip>
              ))}
            </div>
          </div>
        )}

        {/* File Dragger */}
        <Upload.Dragger
          accept=".xlsx,.xls,.csv"
          maxCount={1}
          beforeUpload={(file) => {
            setSelectedFile(file);
            setResult(null);
            return false;
          }}
          onRemove={() => {
            setSelectedFile(null);
            setResult(null);
          }}
          fileList={
            selectedFile
              ? [
                  {
                    uid: "-1",
                    name: selectedFile.name,
                    status: "done",
                    size: selectedFile.size,
                  } as any,
                ]
              : []
          }
        >
          <p className="ant-upload-drag-icon flex justify-center">
            <UploadCloud size={34} className="text-indigo-500" />
          </p>
          <p className="ant-upload-text text-sm font-medium text-gray-800">
            Click or drag an Excel (.xlsx, .xls) or CSV (.csv) file here
          </p>
          <p className="ant-upload-hint text-xs text-gray-500">
            Supports up to 50MB. Include required columns: title, description.
          </p>
        </Upload.Dragger>

        {/* Upload Summary Result */}
        {result && (
          <div className="space-y-3 border border-gray-200 rounded-xl p-4 bg-white">
            <div className="text-sm font-semibold text-gray-800">
              Sync Summary ({result.totalRows} rows processed)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
                <div className="text-xs text-emerald-700 flex items-center gap-1 font-medium">
                  <CheckCircle2 size={13} /> Created
                </div>
                <div className="text-xl font-bold text-emerald-800 mt-0.5">{result.created}</div>
              </div>
              <div className="rounded-lg bg-blue-50 border border-blue-200 p-2.5">
                <div className="text-xs text-blue-700 flex items-center gap-1 font-medium">
                  <RefreshCw size={13} /> Updated
                </div>
                <div className="text-xl font-bold text-blue-800 mt-0.5">{result.updated}</div>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                <div className="text-xs text-slate-600 flex items-center gap-1 font-medium">
                  <MinusCircle size={13} /> Unchanged
                </div>
                <div className="text-xl font-bold text-slate-700 mt-0.5">{result.unchanged}</div>
              </div>
              <div className="rounded-lg bg-red-50 border border-red-200 p-2.5">
                <div className="text-xs text-red-700 flex items-center gap-1 font-medium">
                  <AlertCircle size={13} /> Failed
                </div>
                <div className="text-xl font-bold text-red-800 mt-0.5">{result.failed}</div>
              </div>
            </div>

            {result.errors && result.errors.length > 0 && (
              <Table
                size="small"
                pagination={{ pageSize: 5 }}
                rowKey={(r) => `${r.row}-${r.title}`}
                dataSource={result.errors}
                columns={[
                  { title: "Row #", dataIndex: "row", width: 70 },
                  {
                    title: "Title",
                    dataIndex: "title",
                    width: 220,
                    render: (t: string) => (
                      <span className="text-xs font-medium text-gray-700 truncate block max-w-[200px]">
                        {t || "(empty)"}
                      </span>
                    ),
                  },
                  {
                    title: "Error",
                    dataIndex: "error",
                    render: (e: string) => <span className="text-xs text-red-600">{e}</span>,
                  },
                ]}
              />
            )}
          </div>
        )}

        {/* Collapsible Column Reference */}
        <Collapse
          size="small"
          items={[
            {
              key: "guide",
              label: (
                <span className="text-xs font-semibold text-gray-700">
                  Column Specifications (Required vs Optional)
                </span>
              ),
              children: (
                <div className="max-h-56 overflow-y-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-200 text-gray-500">
                        <th className="py-1.5 pr-2">Column</th>
                        <th className="py-1.5 pr-2">Status</th>
                        <th className="py-1.5">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COLUMN_GUIDE.map((col) => (
                        <tr key={col.name} className="border-b border-gray-100">
                          <td className="py-1.5 pr-2 font-mono font-semibold text-gray-800">
                            {col.name}
                          </td>
                          <td className="py-1.5 pr-2">
                            {col.required ? (
                              <Tag color="red" className="text-[10px] m-0">
                                Required
                              </Tag>
                            ) : (
                              <Tag color="default" className="text-[10px] m-0">
                                Optional
                              </Tag>
                            )}
                          </td>
                          <td className="py-1.5 text-gray-600">{col.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            },
          ]}
        />
      </div>
    </Modal>
  );
};
