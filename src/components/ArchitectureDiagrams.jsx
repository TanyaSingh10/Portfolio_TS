import { useState } from 'react';
import { Play, RotateCcw, Code2, Network } from 'lucide-react';

/* --------------------------------------------------------------------------
 * 01. Ansible + Nginx Interactive Provisioning Diagram
 * ------------------------------------------------------------------------ */
const ANSIBLE_STEPS = [
  {
    id: 'repo',
    label: 'GitHub',
    role: 'Playbook & Role Source',
    detail: 'Version-controlled ansible.cfg, inventory.ini, and roles/nginx/ tasks & templates.',
  },
  {
    id: 'control',
    label: 'Ansible Control',
    role: 'Orchestration Engine',
    detail: 'Parses inventory variables and executes idempotent YAML tasks over agentless SSH.',
  },
  {
    id: 'roles',
    label: 'Roles & Inventory',
    role: 'Modular Configuration',
    detail: 'Separates web host groups, Jinja2 server blocks, and reload handlers cleanly.',
  },
  {
    id: 'hosts',
    label: 'Linux Hosts',
    role: 'Managed Target Nodes',
    detail: 'Receives package installation, directory permissions, and validated site configuration.',
  },
  {
    id: 'nginx',
    label: 'Nginx Service',
    role: 'HTTP Server Daemon',
    detail: 'Validates nginx -t syntax and triggers handler reload for consistent deployment state.',
  },
];

const ANSIBLE_SPECIMEN = `# roles/nginx/tasks/main.yml
- name: Ensure Nginx package is installed
  ansible.builtin.apt:
    name: nginx
    state: present
    update_cache: true

- name: Deploy virtual host configuration
  ansible.builtin.template:
    src: nginx.conf.j2
    dest: /etc/nginx/sites-available/default
    validate: "nginx -t -c /etc/nginx/nginx.conf"
  notify: Reload Nginx`;

function AnsibleDiagram() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [running, setRunning] = useState(false);
  const [viewMode, setViewMode] = useState('diagram');

  const runSimulation = () => {
    if (running) return;
    setViewMode('diagram');
    setRunning(true);
    setActiveIndex(0);
    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      if (step >= ANSIBLE_STEPS.length) {
        clearInterval(timer);
        setRunning(false);
      } else {
        setActiveIndex(step);
      }
    }, 600);
  };

  const current = ANSIBLE_STEPS[activeIndex];

  return (
    <div className="border border-[#171717] bg-[#EDECE6] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#171717]/20">
        <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#171717]/70">
          INTERACTIVE ARCHITECTURE // ANSIBLE → MANAGED HOSTS → NGINX
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'diagram' ? 'code' : 'diagram')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#171717]/40 hover:border-[#171717] font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            {viewMode === 'diagram' ? <Code2 className="w-3 h-3" /> : <Network className="w-3 h-3" />}
            <span>{viewMode === 'diagram' ? 'Role YAML' : 'Schematic'}</span>
          </button>
          <button
            type="button"
            onClick={runSimulation}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#253BEE] text-[#EDECE6] hover:bg-[#171717] disabled:opacity-60 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3" />
            <span>{running ? 'Provisioning...' : 'Trace Playbook'}</span>
          </button>
        </div>
      </div>

      {viewMode === 'code' ? (
        <pre className="bg-[#171717] text-[#EDECE6] p-4 font-mono-tech text-xs leading-relaxed overflow-x-auto">
          <code>{ANSIBLE_SPECIMEN}</code>
        </pre>
      ) : (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 600 32"
            className="w-full h-7 mb-2 hidden sm:block"
            fill="none"
          >
            <line x1="60" y1="16" x2="540" y2="16" stroke="#171717" strokeOpacity="0.22" strokeWidth="1" />
            <line
              x1="60"
              y1="16"
              x2={60 + activeIndex * 120}
              y2="16"
              stroke="#253BEE"
              strokeWidth="2"
            />
            {ANSIBLE_STEPS.map((node, idx) => {
              const cx = 60 + idx * 120;
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <rect
                  key={node.id}
                  x={cx - 5}
                  y={11}
                  width="10"
                  height="10"
                  fill={isActive ? '#FF5733' : isPassed ? '#253BEE' : '#EDECE6'}
                  stroke="#171717"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {ANSIBLE_STEPS.map((node, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-3 border transition-colors cursor-pointer relative ${
                    isActive
                      ? 'border-[#253BEE] bg-[#253BEE] text-[#EDECE6]'
                      : isPassed
                      ? 'border-[#171717] bg-[#171717]/5 text-[#171717]'
                      : 'border-[#171717]/30 bg-transparent text-[#171717] hover:border-[#171717]'
                  }`}
                >
                  <span
                    className={`block font-mono-tech text-[10px] mb-1 ${
                      isActive ? 'text-[#EDECE6]/75' : 'text-[#171717]/50'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="block font-display text-sm font-semibold leading-tight">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-[#171717]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#253BEE]">
                {current.role}
              </span>
              <p className="text-xs sm:text-sm text-[#171717]/85 mt-0.5">{current.detail}</p>
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-1 border border-[#171717]/30 shrink-0 self-start sm:self-center">
              SSH / IDEMPOTENT
            </span>
          </div>
        </>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 02. AWS EC2 + CloudWatch + Lambda + IAM Interactive Governance Diagram
 * ------------------------------------------------------------------------ */
const AWS_NODES = {
  ec2: {
    title: 'Amazon EC2',
    subtitle: 'Managed Compute Instance',
    normal: 'Running steady-state workload; emits host telemetry to CloudWatch.',
    breach: 'Target instance stopped, instance type modified by Lambda, and restarted cleanly.',
  },
  cloudwatch: {
    title: 'Amazon CloudWatch',
    subtitle: 'Metrics & Alarm Evaluation',
    normal: 'Monitoring instance metrics within defined operational thresholds (OK state).',
    breach: 'Threshold breached - Alarm state transitions to ALARM and dispatches event trigger.',
  },
  lambda: {
    title: 'AWS Lambda (Python / Boto3)',
    subtitle: 'Automated Resize Handler',
    normal: 'Idle serverless function waiting for CloudWatch alarm invocation.',
    breach: 'Invoked automatically; calls EC2 stop_instances → modify_instance_attribute → start_instances.',
  },
  iam: {
    title: 'AWS IAM Role',
    subtitle: 'Least-Privilege Execution Policy',
    normal: 'Scopes permissions strictly to EC2 instance lifecycle & CloudWatch Logs.',
    breach: 'Authorizes Lambda API calls against EC2 without embedded static credentials.',
  },
};

const AWS_SPECIMEN = `# lambda_function.py (Boto3 EC2 Resize Handler)
import boto3

ec2 = boto3.client("ec2")

def lambda_handler(event, context):
    instance_id = event["detail"]["instance_id"]
    target_type = event["detail"]["target_instance_type"]

    ec2.stop_instances(InstanceIds=[instance_id])
    ec2.get_waiter("instance_stopped").wait(InstanceIds=[instance_id])

    ec2.modify_instance_attribute(
        InstanceId=instance_id,
        InstanceType={"Value": target_type},
    )
    ec2.start_instances(InstanceIds=[instance_id])
    return {"status": "resized", "instance_id": instance_id}`;

function AwsGovernanceDiagram() {
  const [alarmBreached, setAlarmBreached] = useState(false);
  const [selectedNode, setSelectedNode] = useState('cloudwatch');
  const [viewMode, setViewMode] = useState('diagram');

  const nodeInfo = AWS_NODES[selectedNode];

  return (
    <div className="border border-[#171717] bg-[#EDECE6] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#171717]/20">
        <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#171717]/70">
          INTERACTIVE INFRASTRUCTURE // EC2 ↔ CLOUDWATCH → LAMBDA ← IAM
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'diagram' ? 'code' : 'diagram')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-[#171717]/40 hover:border-[#171717] font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            {viewMode === 'diagram' ? <Code2 className="w-3 h-3" /> : <Network className="w-3 h-3" />}
            <span>{viewMode === 'diagram' ? 'Boto3 Handler' : 'Schematic'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('diagram');
              setAlarmBreached((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.12em] uppercase transition-colors cursor-pointer ${
              alarmBreached
                ? 'bg-[#FF5733] text-[#EDECE6]'
                : 'bg-[#171717] text-[#EDECE6] hover:bg-[#FF5733]'
            }`}
          >
            {alarmBreached ? <RotateCcw className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{alarmBreached ? 'Reset to OK State' : 'Simulate Alarm Breach'}</span>
          </button>
        </div>
      </div>

      {viewMode === 'code' ? (
        <pre className="bg-[#171717] text-[#EDECE6] p-4 font-mono-tech text-xs leading-relaxed overflow-x-auto">
          <code>{AWS_SPECIMEN}</code>
        </pre>
      ) : (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 600 44"
            className="w-full h-10 mb-2 hidden sm:block"
            fill="none"
          >
            <line
              x1="75"
              y1="26"
              x2="375"
              y2="26"
              stroke={alarmBreached ? '#FF5733' : '#171717'}
              strokeOpacity={alarmBreached ? 1 : 0.35}
              strokeWidth={alarmBreached ? 2 : 1}
            />
            <path
              d="M 375 22 L 375 8 L 75 8 L 75 22"
              stroke={alarmBreached ? '#FF5733' : '#171717'}
              strokeOpacity={alarmBreached ? 1 : 0.2}
              strokeDasharray={alarmBreached ? 'none' : '4 4'}
              strokeWidth={alarmBreached ? 2 : 1}
            />
            <line
              x1="525"
              y1="26"
              x2="385"
              y2="26"
              stroke="#253BEE"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
            <text x="200" y="18" fill="#171717" fillOpacity="0.6" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              {alarmBreached ? 'BOTO3 RESIZE ACTION ──▶ EC2' : 'TELEMETRY LOOP'}
            </text>
            <text x="418" y="18" fill="#253BEE" fontSize="9" fontFamily="IBM Plex Mono, monospace">
              IAM POLICY
            </text>
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-stretch">
            {[
              { key: 'ec2', tag: alarmBreached ? 'RESIZING' : 'RUNNING' },
              { key: 'cloudwatch', tag: alarmBreached ? 'ALARM' : 'OK' },
              { key: 'lambda', tag: alarmBreached ? 'EXECUTING' : 'STANDBY' },
              { key: 'iam', tag: 'LEAST PRIV' },
            ].map(({ key, tag }) => {
              const item = AWS_NODES[key];
              const isSelected = selectedNode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedNode(key)}
                  className={`text-left p-3 border transition-colors cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#171717] bg-[#171717] text-[#EDECE6]'
                      : 'border-[#171717]/30 hover:border-[#171717]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono-tech text-[9px] tracking-[0.14em] uppercase px-1.5 py-0.5 ${
                        alarmBreached && key !== 'iam'
                          ? 'bg-[#FF5733] text-[#EDECE6]'
                          : isSelected
                          ? 'bg-[#EDECE6]/15 text-[#EDECE6]'
                          : 'bg-[#171717]/10 text-[#171717]'
                      }`}
                    >
                      {tag}
                    </span>
                  </div>
                  <div>
                    <span className="block font-display text-sm font-semibold leading-tight">
                      {item.title}
                    </span>
                    <span
                      className={`block font-mono-tech text-[10px] mt-1 ${
                        isSelected ? 'text-[#EDECE6]/65' : 'text-[#171717]/55'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-[#171717]/20">
            <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase">
              <span
                className="inline-block w-2 h-2"
                style={{ backgroundColor: alarmBreached ? '#FF5733' : '#253BEE' }}
              />
              <span>
                {nodeInfo.title} - {alarmBreached ? 'BREACH WORKFLOW' : 'STEADY STATE'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#171717]/85 mt-1">
              {alarmBreached ? nodeInfo.breach : nodeInfo.normal}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * 03. FastAPI + SQLAlchemy + SQLite Backend Architecture Diagram
 * ------------------------------------------------------------------------ */
const ROLE_SIMULATIONS = {
  admin: {
    label: 'Admin JWT',
    status: '200 OK',
    statusColor: '#253BEE',
    path: 'Client → JWT Verified → RBAC (Admin Granted) → FastAPI Router → SQLAlchemy → SQLite',
    summary: 'Full access to financial record management, category filters, and dashboard aggregations.',
  },
  user: {
    label: 'User JWT',
    status: '200 / 403',
    statusColor: '#171717',
    path: 'Client → JWT Verified → RBAC (Scoped) → FastAPI Router → SQLAlchemy → SQLite',
    summary: 'Permitted to read and filter assigned financial insights; privileged admin mutations return 403.',
  },
  anon: {
    label: 'No Token',
    status: '401 UNAUTHORIZED',
    statusColor: '#FF5733',
    path: 'Client → JWT Guard Rejected → Request Halted Before Router',
    summary: 'Requests without a valid bearer token are blocked at the authentication dependency boundary.',
  },
};

const FASTAPI_SPECIMEN = `# app/dependencies/auth.py (JWT + RBAC Guard)
from fastapi import Depends, HTTPException, status

def require_role(allowed_roles: list[str]):
    def role_checker(current_user = Depends(get_current_user)):
        if current_user.role not in allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Insufficient role permissions",
            )
        return current_user
    return role_checker`;

function FastApiDiagram() {
  const [roleKey, setRoleKey] = useState('admin');
  const [viewMode, setViewMode] = useState('diagram');
  const sim = ROLE_SIMULATIONS[roleKey];

  const layers = [
    { name: 'JWT Auth', ok: roleKey !== 'anon' },
    { name: 'RBAC Guard', ok: roleKey !== 'anon' },
    { name: 'FastAPI Routers', ok: roleKey !== 'anon' },
    { name: 'SQLAlchemy ORM', ok: roleKey !== 'anon' },
    { name: 'SQLite Store', ok: roleKey !== 'anon' },
  ];

  return (
    <div className="border border-[#171717] bg-[#EDECE6] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#171717]/20">
        <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#171717]/70">
          INTERACTIVE BACKEND // JWT → RBAC → FASTAPI → SQLALCHEMY → SQLITE
        </span>
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'diagram' ? 'code' : 'diagram')}
            className="inline-flex items-center gap-1.5 px-2 py-1 border border-[#171717]/40 hover:border-[#171717] font-mono-tech text-[10px] tracking-[0.1em] uppercase transition-colors cursor-pointer mr-1"
          >
            {viewMode === 'diagram' ? <Code2 className="w-3 h-3" /> : <Network className="w-3 h-3" />}
            <span>{viewMode === 'diagram' ? 'RBAC Guard' : 'Schematic'}</span>
          </button>
          {Object.entries(ROLE_SIMULATIONS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setViewMode('diagram');
                setRoleKey(key);
              }}
              className={`px-2 py-1 font-mono-tech text-[10px] tracking-[0.1em] uppercase border transition-colors cursor-pointer ${
                roleKey === key && viewMode === 'diagram'
                  ? 'border-[#171717] bg-[#171717] text-[#EDECE6]'
                  : 'border-[#171717]/30 text-[#171717]/75 hover:border-[#171717]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'code' ? (
        <pre className="bg-[#171717] text-[#EDECE6] p-4 font-mono-tech text-xs leading-relaxed overflow-x-auto">
          <code>{FASTAPI_SPECIMEN}</code>
        </pre>
      ) : (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 600 28"
            className="w-full h-6 mb-2 hidden sm:block"
            fill="none"
          >
            <line
              x1="60"
              y1="14"
              x2={roleKey === 'anon' ? 60 : 540}
              y2="14"
              stroke={roleKey === 'anon' ? '#FF5733' : '#253BEE'}
              strokeWidth="2"
            />
            {roleKey === 'anon' && (
              <line x1="60" y1="14" x2="540" y2="14" stroke="#171717" strokeOpacity="0.2" strokeDasharray="4 4" />
            )}
            {layers.map((layer, idx) => (
              <circle
                key={layer.name}
                cx={60 + idx * 120}
                cy="14"
                r="4"
                fill={roleKey === 'anon' && idx === 0 ? '#FF5733' : layer.ok ? '#253BEE' : '#EDECE6'}
                stroke="#171717"
                strokeWidth="1.5"
              />
            ))}
          </svg>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {layers.map((layer, idx) => (
              <div
                key={layer.name}
                className={`p-3 border transition-colors ${
                  !layer.ok && idx === 0
                    ? 'border-[#FF5733] bg-[#FF5733] text-[#EDECE6]'
                    : !layer.ok
                    ? 'border-[#171717]/20 opacity-45'
                    : 'border-[#171717] bg-[#EDECE6]'
                }`}
              >
                <span className="block font-mono-tech text-[10px] opacity-60 mb-1">
                  L0{idx + 1}
                </span>
                <span className="block font-display text-sm font-semibold leading-tight">
                  {layer.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-[#171717]/20 flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] tracking-[0.1em] uppercase text-[#171717]/65">
                {sim.path}
              </span>
              <span
                className="font-mono-tech text-[10px] font-semibold px-2 py-0.5 text-[#EDECE6]"
                style={{ backgroundColor: sim.statusColor }}
              >
                {sim.status}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#171717]/85">{sim.summary}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default function ProjectDiagram({ type }) {
  if (type === 'ansible') return <AnsibleDiagram />;
  if (type === 'aws') return <AwsGovernanceDiagram />;
  return <FastApiDiagram />;
}
