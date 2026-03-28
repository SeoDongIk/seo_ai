"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

// ===== ONTOLOGY DATA =====
interface NodeData {
  id: string;
  label: string;
  level: number;
  domain: string;
  volume?: number;
  volumeLabel?: string;
  bridge?: boolean;
  bridgeFrom?: number;
  bridgeTo?: number;
  props: Record<string, string>;
}

const nodes: NodeData[] = [
  // Level 0
  { id: 'chatgpt', label: 'ChatGPT', level: 0, domain: 'traffic_brand', volume: 5000000, volumeLabel: '~500만/월', props: { type: '서비스 브랜드', MAU_한국: '2,162만→1,446만(2026.02)', definition: 'OpenAI의 대화형 AI 서비스' } },
  { id: 'gemini', label: '제미나이 (Gemini)', level: 0, domain: 'traffic_brand', volume: 800000, volumeLabel: '~80만/월', props: { type: '서비스 브랜드', MAU_한국: '42만→50만', definition: 'Google의 멀티모달 AI' } },
  { id: 'claude', label: '클로드 (Claude)', level: 0, domain: 'traffic_brand', volume: 300000, volumeLabel: '~30만/월', props: { type: '서비스 브랜드', MAU_한국: '15.8만→26.8만 (+69.9%)', definition: 'Anthropic의 AI 어시스턴트' } },
  { id: 'perplexity', label: '퍼플렉시티', level: 0, domain: 'traffic_brand', volume: 600000, volumeLabel: '~60만/월', props: { type: '서비스 브랜드', MAU_한국: '184만→76만', definition: 'AI 기반 검색 엔진' } },
  { id: 'copilot', label: '코파일럿 (Copilot)', level: 0, domain: 'traffic_brand', volume: 400000, volumeLabel: '~40만/월', props: { type: '서비스 브랜드', MAU_한국: '~30만', definition: 'Microsoft의 AI 어시스턴트' } },
  { id: 'wrtn', label: '뤼튼', level: 0, domain: 'traffic_brand', volume: 500000, volumeLabel: '~50만/월', props: { type: '서비스 브랜드 (국산)', MAU_한국: '~162만', definition: '한국형 AI 플랫폼' } },
  { id: 'grok', label: '그록 (Grok)', level: 0, domain: 'traffic_brand', volume: 350000, volumeLabel: '~35만/월', props: { type: '서비스 브랜드', MAU_한국: '~98만', definition: 'xAI의 AI 챗봇' } },
  { id: 'deepseek', label: '딥시크 (DeepSeek)', level: 0, domain: 'traffic_brand', volume: 250000, volumeLabel: '~25만/월', props: { type: '서비스 브랜드 (중국)', definition: '중국 오픈소스 LLM' } },
  { id: 'ai_keyword', label: 'AI / 인공지능', level: 0, domain: 'traffic_concept', volume: 3000000, volumeLabel: '~300만/월', props: { type: '최상위 범용 키워드', definition: '인공지능 관련 모든 검색의 우산 키워드' } },
  { id: 'genai_keyword', label: '생성형 AI', level: 0, domain: 'traffic_concept', volume: 200000, volumeLabel: '~20만/월', props: { type: '트렌드 키워드', definition: '콘텐츠를 생성하는 AI 기술' } },
  { id: 'prompt_keyword', label: '프롬프트', level: 0, domain: 'traffic_concept', volume: 180000, volumeLabel: '~18만/월', props: { type: '활용 키워드', definition: 'AI에게 지시를 내리는 입력 텍스트' } },
  { id: 'ai_chatbot', label: 'AI 챗봇', level: 0, domain: 'traffic_concept', volume: 150000, volumeLabel: '~15만/월', props: { type: '서비스 유형', definition: 'AI 기반 대화형 인터페이스' } },
  { id: 'ai_image', label: 'AI 이미지 생성', level: 0, domain: 'traffic_concept', volume: 250000, volumeLabel: '~25만/월', props: { type: '활용 키워드', definition: 'AI로 이미지를 생성하는 기술' } },
  { id: 'llm_keyword', label: 'LLM', level: 0, domain: 'traffic_tech', volume: 120000, volumeLabel: '~12만/월', props: { type: '기술 용어', definition: 'Large Language Model' } },
  { id: 'ai_agent_keyword', label: 'AI 에이전트', level: 0, domain: 'traffic_tech', volume: 100000, volumeLabel: '~10만/월', props: { type: '기술 트렌드', definition: '자율적으로 판단·실행하는 AI 시스템' } },
  { id: 'rag_keyword', label: 'RAG', level: 0, domain: 'traffic_tech', volume: 50000, volumeLabel: '~5만/월', props: { type: '기술 용어', definition: 'Retrieval-Augmented Generation' } },
  { id: 'deeplearning_keyword', label: '딥러닝', level: 0, domain: 'traffic_tech', volume: 60000, volumeLabel: '~6만/월', props: { type: '기술 용어', definition: '심층 신경망 기반 기계학습' } },
  { id: 'machinelearning_keyword', label: '머신러닝', level: 0, domain: 'traffic_tech', volume: 55000, volumeLabel: '~5.5만/월', props: { type: '기술 용어', definition: '데이터로부터 학습하는 알고리즘' } },
  { id: 'finetuning_keyword', label: '파인튜닝', level: 0, domain: 'traffic_tech', volume: 30000, volumeLabel: '~3만/월', props: { type: '기술 용어', definition: '사전학습 모델을 특정 용도로 미세조정' } },
  { id: 'gpt_api', label: 'GPT API', level: 0, domain: 'traffic_tech', volume: 25000, volumeLabel: '~2.5만/월', props: { type: '기술 도구', definition: 'OpenAI GPT 모델 API 활용' } },
  { id: 'ai_search', label: 'AI 검색', level: 0, domain: 'traffic_concept', volume: 80000, volumeLabel: '~8만/월', props: { type: '서비스 유형', definition: 'AI 기반 검색 서비스' } },
  { id: 'ai_coding', label: 'AI 코딩', level: 0, domain: 'traffic_tech', volume: 70000, volumeLabel: '~7만/월', props: { type: '활용 키워드', definition: 'AI를 활용한 코드 생성·리뷰' } },
  // Bridge 0→1
  { id: 'br_ai_usage', label: 'AI 활용법', level: 0.5, domain: 'bridge_0_1', bridge: true, volume: 150000, volumeLabel: '~15만/월', bridgeFrom: 0, bridgeTo: 1, props: { type: '브릿지 키워드', definition: '관심→기업 도입 이해 전환점', 콘텐츠흐름: 'ChatGPT 사용법 → 업무 AI 적용 → AI 도입 검토', 추천콘텐츠: '직무별 AI 활용 가이드' } },
  { id: 'br_ai_trend', label: 'AI 트렌드 2026', level: 0.5, domain: 'bridge_0_1', bridge: true, volume: 80000, volumeLabel: '~8만/월', bridgeFrom: 0, bridgeTo: 1, props: { type: '브릿지 키워드', definition: 'AI 트렌드 파악→전략적 사고 전환', 콘텐츠흐름: '에이전틱 AI 등 트렌드 인지 → 비즈니스 혁신 탐색', 추천콘텐츠: '2026 AI 트렌드 리포트' } },
  { id: 'br_prompt_eng', label: '프롬프트 엔지니어링', level: 0.5, domain: 'bridge_0_1', bridge: true, volume: 60000, volumeLabel: '~6만/월', bridgeFrom: 0, bridgeTo: 1, props: { type: '브릿지 키워드', definition: '프롬프트→체계적 AI 운영 역량', 콘텐츠흐름: '프롬프트 작성법 → 설계 내재화 → 업무구조 재설계', 추천콘텐츠: '기업용 프롬프트 설계 가이드' } },
  { id: 'br_ai_compare', label: 'AI 서비스 비교', level: 0.5, domain: 'bridge_0_1', bridge: true, volume: 50000, volumeLabel: '~5만/월', bridgeFrom: 0, bridgeTo: 1, props: { type: '브릿지 키워드', definition: 'GPT vs Claude vs Gemini → 기업 맞춤 AI', 콘텐츠흐름: '서비스별 비교 → 선택 기준 → ROI 사전 평가', 추천콘텐츠: '기업용 AI 비교표' } },
  { id: 'br_agentic_ai', label: '에이전틱 AI', level: 0.5, domain: 'bridge_0_1', bridge: true, volume: 40000, volumeLabel: '~4만/월', bridgeFrom: 0, bridgeTo: 1, props: { type: '브릿지 키워드', definition: '자율 실행 AI→조직 의사결정 구조 재편', 콘텐츠흐름: 'AI 에이전트 이해 → 업무 자율화 인식 → 의사결정구조 재설계', 추천콘텐츠: '에이전틱 AI 적용 시나리오' } },
  // Bridge 1→2
  { id: 'br_dx_ax', label: '디지털 전환 (DX/AX)', level: 1.5, domain: 'bridge_1_2', bridge: true, volume: 15000, volumeLabel: '~1.5만/월', bridgeFrom: 1, bridgeTo: 2, props: { type: '브릿지 키워드', definition: 'BM 혁신→AI 전환 전략 실행', 콘텐츠흐름: 'DX 필요성 → AX 전략 수립 → 도메인별 적용', 추천콘텐츠: 'DX→AX 전환 가이드' } },
  { id: 'br_ai_internalize', label: 'AI 내재화', level: 1.5, domain: 'bridge_1_2', bridge: true, volume: 3000, volumeLabel: '~3천/월', bridgeFrom: 1, bridgeTo: 2, props: { type: '브릿지 키워드', definition: '조직수용성→업무 자동화 적용', 콘텐츠흐름: 'AI 수용도 평가 → 부서별 계획 → 파일럿 실행', 추천콘텐츠: 'AI 내재화 체크리스트' } },
  { id: 'br_ai_pilot', label: 'AI 파일럿 프로젝트', level: 1.5, domain: 'bridge_1_2', bridge: true, volume: 5000, volumeLabel: '~5천/월', bridgeFrom: 1, bridgeTo: 2, props: { type: '브릿지 키워드', definition: 'AI 도입→PoC 파일럿 설계', 콘텐츠흐름: '의사결정 → 파일럿 KPI 설계 → PoC 진행', 추천콘텐츠: 'AI 파일럿 프레임워크' } },
  { id: 'br_work_auto_method', label: '업무 자동화 방법', level: 1.5, domain: 'bridge_1_2', bridge: true, volume: 8000, volumeLabel: '~8천/월', bridgeFrom: 1, bridgeTo: 2, props: { type: '브릿지 키워드', definition: '업무구조 재설계→구체적 자동화', 콘텐츠흐름: '대상 업무 식별 → 도구 선정 → 생성형AI/RPA 적용', 추천콘텐츠: '업무 자동화 매트릭스' } },
  { id: 'br_ai_roi_method', label: 'AI ROI 측정 방법', level: 1.5, domain: 'bridge_1_2', bridge: true, volume: 3000, volumeLabel: '~3천/월', bridgeFrom: 1, bridgeTo: 2, props: { type: '브릿지 키워드', definition: 'ROI 이해→AI 효과 측정 체계', 콘텐츠흐름: 'ROI 개념 → 효과 측정 프레임워크 → KPI 설정', 추천콘텐츠: 'AI ROI 측정 프레임워크' } },
  { id: 'br_data_analysis_ai', label: '데이터 분석 AI', level: 1.5, domain: 'bridge_1_2', bridge: true, volume: 8000, volumeLabel: '~8천/월', bridgeFrom: 1, bridgeTo: 2, props: { type: '브릿지 키워드', definition: '데이터자산화→AI 분석 적용', 콘텐츠흐름: '데이터 확보 → AI 분석 도구 → 제조 데이터 분석', 추천콘텐츠: 'AI 데이터 분석 입문' } },
  // Bridge 2→3
  { id: 'br_ai_consulting_firm', label: 'AI 컨설팅 업체 추천', level: 2.5, domain: 'bridge_2_3', bridge: true, volume: 5000, volumeLabel: '~5천/월', bridgeFrom: 2, bridgeTo: 3, props: { type: '브릿지 키워드', definition: 'AI 전환 전략→실행 파트너 선정', 콘텐츠흐름: '전략 확정 → 업체 비교 → 전문 컨설팅 계약', 추천콘텐츠: 'AI 컨설팅 업체 비교 가이드' } },
  { id: 'br_ai_success_case', label: 'AI 도입 성공 사례', level: 2.5, domain: 'bridge_2_3', bridge: true, volume: 6000, volumeLabel: '~6천/월', bridgeFrom: 2, bridgeTo: 3, props: { type: '브릿지 키워드', definition: '도메인 전략→성공 레퍼런스 확인', 콘텐츠흐름: '적용 분야 결정 → 유사 기업 사례 → 실행 계획', 추천콘텐츠: '업종별 AI 도입 사례집' } },
  { id: 'br_gov_ai_program', label: '정부 AI 지원사업 2026', level: 2.5, domain: 'bridge_2_3', bridge: true, volume: 8000, volumeLabel: '~8천/월', bridgeFrom: 2, bridgeTo: 3, props: { type: '브릿지 키워드', definition: '정부 지원→구체적 프로그램 신청', 콘텐츠흐름: '지원 가능성 인지 → 사업 비교 → 바우처/스프린트 신청', 추천콘텐츠: '2026 AI 지원사업 총정리' } },
  { id: 'br_ai_saas', label: 'AI SaaS 플랫폼', level: 2.5, domain: 'bridge_2_3', bridge: true, volume: 4000, volumeLabel: '~4천/월', bridgeFrom: 2, bridgeTo: 3, props: { type: '브릿지 키워드', definition: '업무자동화→구축/구매 방식 결정', 콘텐츠흐름: '자체 구축 vs SaaS 비교 → 비용 분석 → 기업용 AI 구축', 추천콘텐츠: 'AI SaaS vs 자체 구축 비교' } },
  { id: 'br_nocode_ai', label: '노코드 AI', level: 2.5, domain: 'bridge_2_3', bridge: true, volume: 5000, volumeLabel: '~5천/월', bridgeFrom: 2, bridgeTo: 3, props: { type: '브릿지 키워드', definition: 'AI 구축→비개발자 실행 경로', 콘텐츠흐름: '비용 부담 → 노코드 플랫폼 → 직접 구축', 추천콘텐츠: '노코드 AI 플랫폼 TOP 5' } },
  { id: 'br_smart_factory_build', label: '스마트팩토리 구축', level: 2.5, domain: 'bridge_2_3', bridge: true, volume: 8000, volumeLabel: '~8천/월', bridgeFrom: 2, bridgeTo: 3, props: { type: '브릿지 키워드', definition: '제조 AI→스마트공장 실제 구축', 콘텐츠흐름: '생산 자동화 전략 → 구축 범위 설정 → 정부 지원 연계', 추천콘텐츠: '스마트팩토리 구축 가이드' } },
  // Level 1
  { id: 'ai_adoption', label: 'AI 도입', level: 1, domain: 'strategy', volume: 8000, volumeLabel: '~8천/월', props: { type: '핵심 개념', definition: 'AI 기술을 기업에 적용하는 전체 과정' } },
  { id: 'governance', label: '거버넌스', level: 1, domain: 'strategy', volume: 5000, props: { type: '관리 체계', definition: 'AI 도입·운영의 의사결정 및 통제 구조' } },
  { id: 'kpi', label: 'KPI', level: 1, domain: 'cost', volume: 40000, volumeLabel: '~4만/월', props: { type: '측정 지표', definition: '핵심 성과 지표' } },
  { id: 'incentive', label: '인센티브', level: 1, domain: 'strategy', volume: 15000, props: { type: '동기 부여', definition: 'AI 도입 촉진을 위한 보상 체계' } },
  { id: 'marginal_cost_zero', label: '한계비용 제로', level: 1, domain: 'cost', volume: 2000, props: { type: '경제 원리', definition: 'AI로 추가 생산 시 비용이 0에 수렴' } },
  { id: 'resource_opt', label: '자원최적화', level: 1, domain: 'data', volume: 1500, props: { type: '운영 원리', definition: '유휴 자원을 AI로 최적 배분' } },
  { id: 'gpu_util', label: 'GPU활용률', level: 1, domain: 'data', volume: 3000, props: { type: '기술 지표', definition: 'GPU 연산 자원의 실제 사용 비율' } },
  { id: 'idle_resource', label: '유휴자원', level: 1, domain: 'data', volume: 1200, props: { type: '자원 상태', definition: '활용되지 않고 있는 컴퓨팅/데이터 자원' } },
  { id: 'data_asset', label: '데이터자산화', level: 1, domain: 'data', volume: 2500, props: { type: '데이터 전략', definition: '기업 데이터를 가치 있는 자산으로 전환' } },
  { id: 'data_flywheel', label: '데이터플라이휠', level: 1, domain: 'data', volume: 1800, props: { type: '성장 메커니즘', definition: '데이터→모델→서비스→데이터 선순환 구조' } },
  { id: 'slm', label: 'sLM', level: 1, domain: 'data', volume: 8000, props: { type: '기술 요소', definition: 'Small Language Model' } },
  { id: 'work_redesign', label: '업무구조 재설계', level: 1, domain: 'strategy', volume: 1500, props: { type: '조직 변혁', definition: 'AI 중심 업무 프로세스 재구성' } },
  { id: 'decision_structure', label: '의사결정구조', level: 1, domain: 'strategy', volume: 2000, props: { type: '조직 구조', definition: 'AI 기반 의사결정 체계' } },
  { id: 'org_acceptance', label: '조직수용성', level: 1, domain: 'strategy', volume: 1000, props: { type: '조직 역량', definition: '조직의 AI 수용 준비도' } },
  { id: 'value_surplus', label: '가치잉여', level: 1, domain: 'cost', volume: 800, props: { type: '경제 개념', definition: 'AI로 창출된 초과 가치' } },
  { id: 'biz_innovation', label: '비즈니스모델 혁신', level: 1, domain: 'cost', volume: 3000, props: { type: '전략 개념', definition: 'AI 기반 새로운 수익·가치 창출 모델' } },
  { id: 'roi', label: 'ROI', level: 1, domain: 'cost', volume: 25000, volumeLabel: '~2.5만/월', props: { type: '투자 지표', definition: '투자 대비 수익률' } },
  { id: 'gov_subsidy', label: '정부 지원금', level: 1, domain: 'government', volume: 12000, volumeLabel: '~1.2만/월', props: { type: '재원', definition: '정부 AI 관련 보조금 및 지원 제도' } },
  // Level 2
  { id: 'ax_strategy', label: 'AI 전환 전략 수립', level: 2, domain: 'strategy', volume: 1500, props: { type: '전략 수립', definition: 'AX 로드맵 설계' } },
  { id: 'ai_poc', label: 'AI PoC 진행방법', level: 2, domain: 'strategy', volume: 2000, props: { type: '실행 방법론', definition: 'AI 개념 증명 프로젝트' } },
  { id: 'production_auto', label: '생산 자동화 AI', level: 2, domain: 'manufacturing', volume: 3000, props: { type: '제조 적용', definition: '생산 라인의 AI 자동화' } },
  { id: 'quality_ai', label: '공정 품질관리 AI', level: 2, domain: 'manufacturing', volume: 2500, props: { type: '제조 적용', definition: '실시간 품질 모니터링' } },
  { id: 'mfg_data_analysis', label: '제조 데이터 AI 분석', level: 2, domain: 'manufacturing', volume: 1800, props: { type: '데이터 분석', definition: '제조 공정 데이터 AI 분석' } },
  { id: 'genai_automation', label: '생성형 AI 업무자동화', level: 2, domain: 'automation', volume: 5000, props: { type: '업무 적용', definition: 'LLM 기반 반복 업무 자동화' } },
  { id: 'ai_agent', label: 'AI 에이전트 (구축)', level: 2, domain: 'automation', volume: 4000, props: { type: '기술 구현', definition: '기업용 자율 AI 시스템 구축' } },
  { id: 'rag_build', label: 'RAG 구축', level: 2, domain: 'automation', volume: 3500, props: { type: '기술 구현', definition: 'RAG 시스템 구축' } },
  { id: 'doc_search_ai', label: '사내 문서 검색 AI', level: 2, domain: 'automation', volume: 3000, props: { type: '업무 적용', definition: '사내 문서 AI 검색·요약' } },
  { id: 'ai_counselor', label: 'AI 상담사', level: 2, domain: 'automation', volume: 4500, props: { type: '서비스 적용', definition: 'AI 고객 상담 시스템' } },
  { id: 'sales_auto', label: '영업 자동화 AI', level: 2, domain: 'automation', volume: 2000, props: { type: '영업 적용', definition: 'AI 영업 프로세스 자동화' } },
  { id: 'mfg_predict', label: '제조 품질 예측 AI', level: 2, domain: 'manufacturing', volume: 2200, props: { type: '예측 분석', definition: '제조 품질 이상 사전 예측' } },
  { id: 'knowledge_mgmt', label: '사내 지식관리 AI', level: 2, domain: 'automation', volume: 2800, props: { type: '지식 관리', definition: '조직 지식 AI 체계화·활용' } },
  { id: 'cost_reduction', label: 'AI 도입 비용 절감', level: 2, domain: 'cost', volume: 2500, props: { type: '비용 관리', definition: 'AI를 통한 운영 비용 절감' } },
  { id: 'dev_productivity', label: '개발 생산성 AI 도구', level: 2, domain: 'automation', volume: 3500, props: { type: '개발 도구', definition: 'AI 코드 생성·리뷰 도구' } },
  { id: 'efficiency_kpi', label: 'AI 업무 효율화 KPI', level: 2, domain: 'cost', volume: 1500, props: { type: '성과 측정', definition: 'AI 도입 후 효율 측정 지표' } },
  // Level 3
  { id: 'sme_method', label: '중소기업 AI 도입 방법', level: 3, domain: 'strategy', volume: 2500, props: { type: '실행 가이드', target: '중소기업' } },
  { id: 'mfg_consulting', label: '제조업 AI 컨설팅', level: 3, domain: 'manufacturing', volume: 1800, props: { type: '컨설팅 서비스', target: '제조기업' } },
  { id: 'ai_voucher', label: 'AI 바우처 신청방법', level: 3, domain: 'government', volume: 6000, props: { type: '정부 지원', target: '중소·중견기업' } },
  { id: 'ax_sprint', label: 'AX 스프린트 지원사업', level: 3, domain: 'government', volume: 3500, props: { type: '정부 지원', target: '전산업' } },
  { id: 'smart_factory', label: '스마트공장 AI 고도화', level: 3, domain: 'manufacturing', volume: 4000, props: { type: '고도화 프로젝트', target: '제조기업' } },
  { id: 'sme_cost', label: '중소기업 AI 도입 비용', level: 3, domain: 'cost', volume: 3000, props: { type: '비용 정보', target: '중소기업' } },
  { id: 'mfg_case', label: '제조 AI 도입 사례', level: 3, domain: 'manufacturing', volume: 2200, props: { type: '사례 연구', target: '제조기업' } },
  { id: 'mfg_edu', label: '제조업 AI 활용 교육', level: 3, domain: 'manufacturing', volume: 1500, props: { type: '교육 프로그램', target: '제조기업 임직원' } },
  { id: 'mid_ax', label: '중견기업 AX 컨설팅', level: 3, domain: 'strategy', volume: 1200, props: { type: '컨설팅 서비스', target: '중견기업' } },
  { id: 'genai_case', label: '생성형 AI 업무자동화 사례', level: 3, domain: 'automation', volume: 3500, props: { type: '사례 연구', target: '전산업' } },
  { id: 'agent_cost', label: 'AI 에이전트 구축 비용', level: 3, domain: 'automation', volume: 2800, props: { type: '비용 정보', target: '전산업' } },
  { id: 'cs_auto', label: '고객센터 AI 자동화', level: 3, domain: 'automation', volume: 3200, props: { type: '서비스 적용', target: '고객센터 운영기업' } },
  { id: 'rag_case', label: 'RAG 구축 사례', level: 3, domain: 'automation', volume: 2500, props: { type: '사례 연구', target: '전산업' } },
  { id: 'counselor_effect', label: 'AI 상담사 도입 효과', level: 3, domain: 'automation', volume: 1800, props: { type: '효과 분석', target: '서비스기업' } },
  { id: 'sales_case', label: '영업 자동화 AI 사례', level: 3, domain: 'automation', volume: 1500, props: { type: '사례 연구', target: '영업 중심 기업' } },
  { id: 'poc_case', label: 'AI PoC 성공 사례', level: 3, domain: 'strategy', volume: 2000, props: { type: '사례 연구', target: '전산업' } },
  { id: 'enterprise_genai', label: '기업용 생성형 AI 구축', level: 3, domain: 'automation', volume: 4000, props: { type: '구축 가이드', target: '중견·대기업' } },
  { id: 'ax_roi', label: 'AX 도입 ROI', level: 3, domain: 'cost', volume: 1500, props: { type: '투자 분석', target: '전산업' } },
];

const edges: [string, string][] = [
  ['chatgpt','genai_keyword'],['chatgpt','prompt_keyword'],['chatgpt','llm_keyword'],['gemini','llm_keyword'],['gemini','ai_search'],['claude','llm_keyword'],['claude','ai_coding'],['perplexity','ai_search'],['perplexity','rag_keyword'],['copilot','ai_coding'],['copilot','genai_keyword'],['wrtn','genai_keyword'],['wrtn','prompt_keyword'],['grok','llm_keyword'],['deepseek','llm_keyword'],['deepseek','finetuning_keyword'],['ai_keyword','genai_keyword'],['ai_keyword','ai_chatbot'],['ai_keyword','ai_image'],['ai_keyword','ai_search'],['genai_keyword','prompt_keyword'],['genai_keyword','llm_keyword'],['llm_keyword','rag_keyword'],['llm_keyword','finetuning_keyword'],['llm_keyword','ai_agent_keyword'],['llm_keyword','gpt_api'],['ai_agent_keyword','rag_keyword'],['deeplearning_keyword','machinelearning_keyword'],['ai_chatbot','chatgpt'],
  ['chatgpt','br_ai_usage'],['gemini','br_ai_usage'],['claude','br_ai_usage'],['wrtn','br_ai_usage'],['copilot','br_ai_usage'],['ai_keyword','br_ai_trend'],['genai_keyword','br_ai_trend'],['prompt_keyword','br_prompt_eng'],['chatgpt','br_prompt_eng'],['chatgpt','br_ai_compare'],['gemini','br_ai_compare'],['claude','br_ai_compare'],['grok','br_ai_compare'],['perplexity','br_ai_compare'],['ai_agent_keyword','br_agentic_ai'],['llm_keyword','br_agentic_ai'],
  ['br_ai_usage','ai_adoption'],['br_ai_usage','work_redesign'],['br_ai_trend','biz_innovation'],['br_ai_trend','data_flywheel'],['br_prompt_eng','work_redesign'],['br_prompt_eng','slm'],['br_ai_compare','roi'],['br_ai_compare','ai_adoption'],['br_agentic_ai','decision_structure'],['br_agentic_ai','work_redesign'],['br_agentic_ai','data_flywheel'],
  ['ai_keyword','ai_adoption'],['genai_keyword','slm'],['llm_keyword','slm'],['rag_keyword','data_asset'],['finetuning_keyword','slm'],['finetuning_keyword','data_flywheel'],['deeplearning_keyword','data_asset'],['machinelearning_keyword','data_asset'],['ai_chatbot','org_acceptance'],['gpt_api','slm'],
  ['ai_adoption','governance'],['ai_adoption','roi'],['ai_adoption','work_redesign'],['governance','decision_structure'],['governance','org_acceptance'],['kpi','roi'],['kpi','incentive'],['incentive','org_acceptance'],['marginal_cost_zero','resource_opt'],['marginal_cost_zero','value_surplus'],['resource_opt','gpu_util'],['resource_opt','idle_resource'],['gpu_util','idle_resource'],['data_asset','data_flywheel'],['data_asset','slm'],['data_flywheel','slm'],['work_redesign','decision_structure'],['work_redesign','org_acceptance'],['value_surplus','biz_innovation'],['biz_innovation','roi'],['gov_subsidy','ai_adoption'],
  ['biz_innovation','br_dx_ax'],['ai_adoption','br_dx_ax'],['org_acceptance','br_ai_internalize'],['work_redesign','br_ai_internalize'],['ai_adoption','br_ai_pilot'],['roi','br_ai_pilot'],['work_redesign','br_work_auto_method'],['incentive','br_work_auto_method'],['roi','br_ai_roi_method'],['kpi','br_ai_roi_method'],['data_asset','br_data_analysis_ai'],['data_flywheel','br_data_analysis_ai'],
  ['br_dx_ax','ax_strategy'],['br_dx_ax','genai_automation'],['br_ai_internalize','genai_automation'],['br_ai_internalize','ai_agent'],['br_ai_internalize','knowledge_mgmt'],['br_ai_pilot','ai_poc'],['br_ai_pilot','production_auto'],['br_work_auto_method','genai_automation'],['br_work_auto_method','sales_auto'],['br_work_auto_method','doc_search_ai'],['br_ai_roi_method','efficiency_kpi'],['br_ai_roi_method','cost_reduction'],['br_data_analysis_ai','mfg_data_analysis'],['br_data_analysis_ai','mfg_predict'],['br_data_analysis_ai','quality_ai'],
  ['ai_adoption','ax_strategy'],['ai_adoption','ai_poc'],['governance','ax_strategy'],['resource_opt','production_auto'],['data_asset','quality_ai'],['data_asset','rag_build'],['data_asset','knowledge_mgmt'],['slm','genai_automation'],['slm','ai_agent'],['slm','rag_build'],['slm','dev_productivity'],['work_redesign','production_auto'],['decision_structure','ai_agent'],['kpi','quality_ai'],['kpi','efficiency_kpi'],['roi','cost_reduction'],['marginal_cost_zero','cost_reduction'],['org_acceptance','ax_strategy'],
  ['rag_build','doc_search_ai'],['rag_build','knowledge_mgmt'],['ai_agent','ai_counselor'],['ai_agent','dev_productivity'],['quality_ai','mfg_predict'],['genai_automation','sales_auto'],
  ['ax_strategy','br_ai_consulting_firm'],['ai_poc','br_ai_consulting_firm'],['genai_automation','br_ai_success_case'],['production_auto','br_ai_success_case'],['ai_agent','br_ai_success_case'],['rag_build','br_ai_success_case'],['gov_subsidy','br_gov_ai_program'],['cost_reduction','br_gov_ai_program'],['genai_automation','br_ai_saas'],['rag_build','br_ai_saas'],['dev_productivity','br_nocode_ai'],['ai_agent','br_nocode_ai'],['production_auto','br_smart_factory_build'],['quality_ai','br_smart_factory_build'],['mfg_predict','br_smart_factory_build'],
  ['br_ai_consulting_firm','mfg_consulting'],['br_ai_consulting_firm','mid_ax'],['br_ai_consulting_firm','sme_method'],['br_ai_success_case','genai_case'],['br_ai_success_case','mfg_case'],['br_ai_success_case','poc_case'],['br_ai_success_case','rag_case'],['br_ai_success_case','sales_case'],['br_gov_ai_program','ai_voucher'],['br_gov_ai_program','ax_sprint'],['br_ai_saas','enterprise_genai'],['br_ai_saas','sme_cost'],['br_ai_saas','agent_cost'],['br_nocode_ai','enterprise_genai'],['br_nocode_ai','agent_cost'],['br_nocode_ai','cs_auto'],['br_smart_factory_build','smart_factory'],['br_smart_factory_build','mfg_case'],['br_smart_factory_build','mfg_edu'],
  ['ax_strategy','sme_method'],['ax_strategy','mid_ax'],['ai_poc','poc_case'],['genai_automation','genai_case'],['genai_automation','enterprise_genai'],['ai_agent','agent_cost'],['ai_agent','cs_auto'],['rag_build','rag_case'],['ai_counselor','cs_auto'],['ai_counselor','counselor_effect'],['sales_auto','sales_case'],['cost_reduction','sme_cost'],['cost_reduction','ax_roi'],['efficiency_kpi','counselor_effect'],['doc_search_ai','rag_case'],['gov_subsidy','ai_voucher'],['gov_subsidy','ax_sprint'],['org_acceptance','mfg_edu'],['roi','ax_roi'],['governance','mid_ax'],['mfg_predict','mfg_case'],
  ['chatgpt','genai_automation'],['chatgpt','dev_productivity'],['claude','dev_productivity'],['claude','ai_agent'],['copilot','dev_productivity'],['ai_agent_keyword','ai_agent'],['rag_keyword','rag_build'],['ai_chatbot','ai_counselor'],['ai_coding','dev_productivity'],['ai_search','knowledge_mgmt'],['deeplearning_keyword','mfg_predict'],['machinelearning_keyword','quality_ai'],
];

const levelColors: Record<number, number> = { 0: 0x50ff96, 1: 0xff6b9d, 2: 0xffd93d, 3: 0x6bcfff };
const bridgeColorMap: Record<string, number> = { bridge_0_1: 0xffaa32, bridge_1_2: 0xff7eb3, bridge_2_3: 0x88ddff };
const domainAngles: Record<string, number> = {
  traffic_brand: 0, traffic_concept: Math.PI/5, traffic_tech: 2*Math.PI/5,
  bridge_0_1: Math.PI/10, manufacturing: 3*Math.PI/5, automation: 4*Math.PI/5, strategy: Math.PI,
  bridge_1_2: 5.5*Math.PI/5, cost: 7*Math.PI/5, data: 8*Math.PI/5, government: 9*Math.PI/5,
  bridge_2_3: 6.5*Math.PI/5,
};

function getNodeColor(n: NodeData): number {
  return n.bridge ? (bridgeColorMap[n.domain] || 0xffaa32) : (levelColors[n.level] || 0xffffff);
}
function getNodeSize(n: NodeData, vs: boolean): number {
  if (!vs) return n.bridge ? 2.5 : ({0:4,1:3,2:2.5,3:2} as Record<number,number>)[n.level] ?? 3;
  const v = n.volume || 1000;
  if (v >= 1000000) return 6.5 + Math.log10(v/1000000)*3.5;
  if (v >= 100000) return 4 + (v/1000000)*5;
  if (v >= 10000) return 2.8 + (v/100000)*2.5;
  return 1.6 + (v/10000)*2;
}

function makeTextSprite(text: string, color: string, fontSize: number): THREE.Sprite {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d")!;
  c.width = 512; c.height = 80;
  ctx.font = `bold ${fontSize}px "Segoe UI","Apple SD Gothic Neo",sans-serif`;
  ctx.fillStyle = color; ctx.textAlign = "center";
  ctx.shadowColor = "rgba(0,0,0,0.9)"; ctx.shadowBlur = 5;
  ctx.fillText(text, 256, 45);
  const tex = new THREE.CanvasTexture(c); tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.88 });
  const s = new THREE.Sprite(mat); s.scale.set(36, 5.5, 1); return s;
}

export default function Ontology3DPage() {
  const mountRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [volumeScaling, setVolumeScaling] = useState(true);
  const [bridgeHighlight, setBridgeHighlight] = useState(true);
  const stateRef = useRef({ autoRotate: true, showLabels: true, volumeScaling: true, bridgeHighlight: true });
  const sceneDataRef = useRef<{
    nodeMeshes: Record<string, THREE.Mesh>; labelSprites: Record<string, THREE.Sprite>;
    glowMeshes: Record<string, THREE.Mesh>; edgeLines: THREE.Line[];
    nodePositions: Record<string, THREE.Vector3>; camera: THREE.PerspectiveCamera;
    cameraAngle: { theta: number; phi: number }; cameraDistance: number;
    pivot: THREE.Vector3; isDragging: boolean; prevMouse: {x:number;y:number};
    mouse: THREE.Vector2; hoveredNode: string|null; time: number; animId: number;
  } | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 3000);
    camera.position.set(0, 100, 420);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(innerWidth, innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0x223355, 0.5));
    [{ c:0x50ff96,i:0.7,d:600,p:[150,200,100] }, { c:0x7eb8ff,i:0.9,d:500,p:[-100,100,-150] },
     { c:0xff6b9d,i:0.5,d:400,p:[0,-100,200] }, { c:0xffaa32,i:0.6,d:500,p:[100,0,-100] }]
    .forEach(l => { const p = new THREE.PointLight(l.c,l.i,l.d); p.position.set(...(l.p as [number,number,number])); scene.add(p); });

    const nodePositions: Record<string, THREE.Vector3> = {};
    const nodeMeshes: Record<string, THREE.Mesh> = {};
    const labelSprites: Record<string, THREE.Sprite> = {};
    const glowMeshes: Record<string, THREE.Mesh> = {};
    const edgeLines: THREE.Line[] = [];

    const dc: Record<string,number> = {}; const di: Record<string,number> = {};
    nodes.forEach(n => { const k = n.domain+"_"+n.level; dc[k] = (dc[k]||0)+1; });
    let seed = 42;
    const sr = () => { seed = (seed*16807)%2147483647; return (seed-1)/2147483646; };

    nodes.forEach(n => {
      const k = n.domain+"_"+n.level; di[k] = di[k]||0; const idx = di[k]++; const cnt = dc[k];
      let ba: number, sp: number, lr: number, ly: number;
      if (n.bridge) {
        ba = domainAngles[n.domain]||0; sp = Math.PI/2.5;
        lr = ({bridge_0_1:120,bridge_1_2:85,bridge_2_3:130} as Record<string,number>)[n.domain]||100;
        ly = ({bridge_0_1:8,bridge_1_2:-18,bridge_2_3:12} as Record<string,number>)[n.domain]||0;
      } else {
        ba = domainAngles[n.domain]||0; sp = n.level===0 ? Math.PI/3 : Math.PI/4.5;
        lr = ({0:185,1:55,2:110,3:155} as Record<number,number>)[n.level]??100;
        ly = ({0:48,1:-38,2:-5,3:28} as Record<number,number>)[n.level]??0;
      }
      const a = ba + (cnt>1 ? (idx/(cnt-1)-0.5)*sp : 0);
      const r = lr + (sr()-0.5)*16;
      nodePositions[n.id] = new THREE.Vector3(Math.cos(a)*r+(sr()-0.5)*10, ly+(sr()-0.5)*10, Math.sin(a)*r+(sr()-0.5)*10);
    });

    nodes.forEach(n => {
      const sz = getNodeSize(n, true); const col = getNodeColor(n);
      const geo = n.bridge ? new THREE.OctahedronGeometry(sz,0) : new THREE.SphereGeometry(sz, n.level===0?32:20, n.level===0?32:20);
      const mat = new THREE.MeshPhongMaterial({ color:col, emissive:col, emissiveIntensity:n.bridge?0.45:n.level===0?0.5:0.25, transparent:true, opacity:n.bridge?0.92:n.level===0?0.95:0.85, shininess:n.bridge?100:n.level===0?120:60 });
      const mesh = new THREE.Mesh(geo, mat); mesh.position.copy(nodePositions[n.id]); mesh.userData = n;
      scene.add(mesh); nodeMeshes[n.id] = mesh;
      const gs = n.bridge ? sz*2 : n.level===0 ? sz*2.2 : sz*1.5;
      const gm = new THREE.Mesh(new THREE.SphereGeometry(gs,12,12), new THREE.MeshBasicMaterial({ color:col, transparent:true, opacity:n.bridge?0.1:n.level===0?0.1:0.05 }));
      mesh.add(gm); glowMeshes[n.id] = gm;
      if (!n.bridge && n.level===0 && (n.volume||0)>=100000) {
        const ring = new THREE.Mesh(new THREE.RingGeometry(sz*1.7,sz*2,32), new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0.15,side:THREE.DoubleSide}));
        ring.rotation.x = Math.PI/2; mesh.add(ring);
      }
    });

    nodes.forEach(n => {
      const col = getNodeColor(n); const hex = "#"+new THREE.Color(col).getHexString();
      const fs = n.bridge ? 17 : n.level===0 ? ((n.volume||0)>=1000000?24:20) : 16;
      const sp = makeTextSprite(n.label, hex, fs); const sz = getNodeSize(n,true);
      sp.position.set(nodePositions[n.id].x, nodePositions[n.id].y+sz+4.5, nodePositions[n.id].z);
      scene.add(sp); labelSprites[n.id] = sp;
    });

    edges.forEach(([f,t]) => {
      if (!nodePositions[f]||!nodePositions[t]) return;
      const fn = nodes.find(x=>x.id===f)!, tn = nodes.find(x=>x.id===t)!;
      if (!fn||!tn) return;
      const ib = !!fn.bridge || !!tn.bridge;
      const ht = !fn.bridge && !tn.bridge && (fn.level===0||tn.level===0);
      let ec: number, eo: number;
      if (ib) { const bn = fn.bridge?fn:tn; ec = bridgeColorMap[bn.domain]||0xffaa32; eo = 0.25; }
      else if (ht) { ec = 0x2a5540; eo = 0.12; }
      else { ec = 0x28304a; eo = 0.15; }
      const lm = new THREE.LineBasicMaterial({color:ec,transparent:true,opacity:eo});
      const lg = new THREE.BufferGeometry().setFromPoints([nodePositions[f],nodePositions[t]]);
      const ln = new THREE.Line(lg, lm);
      ln.userData = { from:f, to:t, isBridgeEdge:ib, baseColor:ec, baseOpacity:eo };
      scene.add(ln); edgeLines.push(ln);
    });

    const sp: number[] = [];
    for (let i=0;i<3000;i++) sp.push((sr()-0.5)*1800,(sr()-0.5)*1800,(sr()-0.5)*1800);
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
    scene.add(new THREE.Points(sg, new THREE.PointsMaterial({color:0x2a3355,size:0.4,transparent:true,opacity:0.45})));

    [55,85,110,120,130,155,185].forEach((r,i) => {
      const curve = new THREE.EllipseCurve(0,0,r,r,0,2*Math.PI,false,0);
      const pts = curve.getPoints(128);
      const yv = [-38,-18,-5,8,12,28,48][i];
      const g = new THREE.BufferGeometry().setFromPoints(pts.map(p=>new THREE.Vector3(p.x,yv,p.y)));
      const ib = [1,3,4].includes(i);
      scene.add(new THREE.Line(g, new THREE.LineBasicMaterial({color:ib?0x2a2820:0x1a2240,transparent:true,opacity:ib?0.12:0.1})));
    });

    const S = {
      nodeMeshes, labelSprites, glowMeshes, edgeLines, nodePositions, camera,
      cameraAngle: {theta:0, phi:Math.PI/7}, cameraDistance: 420,
      pivot: new THREE.Vector3(0,5,0), isDragging: false, prevMouse: {x:0,y:0},
      mouse: new THREE.Vector2(), hoveredNode: null as string|null, time: 0, animId: 0,
    };
    sceneDataRef.current = S;

    function uc() {
      camera.position.x = S.pivot.x+S.cameraDistance*Math.cos(S.cameraAngle.phi)*Math.sin(S.cameraAngle.theta);
      camera.position.y = S.pivot.y+S.cameraDistance*Math.sin(S.cameraAngle.phi);
      camera.position.z = S.pivot.z+S.cameraDistance*Math.cos(S.cameraAngle.phi)*Math.cos(S.cameraAngle.theta);
      camera.lookAt(S.pivot);
    }
    uc();

    const ray = new THREE.Raycaster();
    const tip = tooltipRef.current!;

    function rh() {
      nodes.forEach(n => {
        const m = nodeMeshes[n.id]; if (!m) return;
        const mt = m.material as THREE.MeshPhongMaterial;
        mt.emissiveIntensity = n.bridge?0.45:n.level===0?0.5:0.25;
        mt.opacity = n.bridge?0.92:n.level===0?0.95:0.85;
        m.scale.set(1,1,1);
        if (labelSprites[n.id]) labelSprites[n.id].material.opacity = 0.88;
      });
      edgeLines.forEach(l => {
        const lm = l.material as THREE.LineBasicMaterial;
        lm.opacity = l.userData.baseOpacity; lm.color.set(l.userData.baseColor);
      });
    }

    function buildTooltip(node: NodeData, connected: Set<string>) {
      const ln: Record<number,string> = {0:"유입 키워드",0.5:"브릿지",1:"기초 개념",1.5:"브릿지",2:"도메인 전략",2.5:"브릿지",3:"구체적 실행"};
      const col = getNodeColor(node);
      const ch = "#"+new THREE.Color(col).getHexString();
      const t = tip;

      while (t.firstChild) t.removeChild(t.firstChild);

      const h3 = document.createElement("h3");
      h3.textContent = node.label;
      h3.style.cssText = "font-size:15px;color:#7eb8ff;margin-bottom:4px";
      t.appendChild(h3);

      const lb = document.createElement("div");
      lb.textContent = `Level ${node.level} · ${ln[node.level]||""}`;
      lb.style.cssText = `display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;margin-bottom:6px;margin-right:4px;background:${ch}18;color:${ch};border:1px solid ${ch}40`;
      t.appendChild(lb);

      if (node.bridge) {
        const bb = document.createElement("div");
        bb.textContent = `Bridge ${node.bridgeFrom}→${node.bridgeTo}`;
        bb.style.cssText = "display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;margin-bottom:6px;background:rgba(255,170,50,0.15);color:#ffaa32;border:1px solid rgba(255,170,50,0.35)";
        t.appendChild(bb);
      }

      if (node.volume) {
        const vb = document.createElement("div");
        const vs = node.volume >= 10000 ? Math.round(node.volume/10000)+"만" : node.volume.toLocaleString();
        vb.textContent = `검색량: ${node.volumeLabel || vs+"/월"}`;
        vb.style.cssText = "display:inline-block;padding:2px 10px;border-radius:20px;font-size:10px;margin-bottom:6px;background:rgba(50,255,150,0.12);color:#50ff96;border:1px solid rgba(50,255,150,0.3)";
        t.appendChild(vb);
      }

      const dm = document.createElement("div");
      dm.textContent = `도메인: ${node.domain}`;
      dm.style.cssText = "font-size:10.5px;color:#556688;margin-bottom:5px";
      t.appendChild(dm);

      const pd = document.createElement("div");
      pd.style.cssText = "font-size:11.5px;line-height:1.7;color:#99aad0";
      Object.entries(node.props).forEach(([k,v]) => {
        if (k==="콘텐츠흐름"||k==="추천콘텐츠") return;
        const line = document.createElement("div");
        const label = document.createElement("span");
        label.textContent = k+": ";
        label.style.cssText = "color:#6a9fff;font-weight:600";
        line.appendChild(label);
        line.appendChild(document.createTextNode(v));
        pd.appendChild(line);
      });
      t.appendChild(pd);

      if (node.props.콘텐츠흐름) {
        const fd = document.createElement("div");
        fd.textContent = "콘텐츠 흐름: "+node.props.콘텐츠흐름;
        fd.style.cssText = "color:#ffaa32;font-size:12px;margin-top:6px;padding-top:6px;border-top:1px solid rgba(255,170,50,0.15)";
        t.appendChild(fd);
      }
      if (node.props.추천콘텐츠) {
        const rd = document.createElement("div");
        rd.textContent = "추천: "+node.props.추천콘텐츠;
        rd.style.cssText = "font-size:11px;color:#ffaa32;margin-top:4px";
        t.appendChild(rd);
      }

      const cd = document.createElement("div");
      cd.textContent = `연결 노드: ${connected.size}개`;
      cd.style.cssText = "font-size:10.5px;color:#445566;margin-top:5px";
      t.appendChild(cd);
    }

    function ch() {
      ray.setFromCamera(S.mouse, camera);
      const ix = ray.intersectObjects(Object.values(nodeMeshes), false);
      if (ix.length > 0) {
        const nd = ix[0].object.userData as NodeData;
        if (S.hoveredNode !== nd.id) {
          if (S.hoveredNode) rh();
          S.hoveredNode = nd.id;
          const m = nodeMeshes[nd.id];
          (m.material as THREE.MeshPhongMaterial).emissiveIntensity = 1;
          m.scale.set(1.5,1.5,1.5);
          const conn = new Set<string>();
          edgeLines.forEach(l => {
            if (l.userData.from===nd.id||l.userData.to===nd.id) {
              (l.material as THREE.LineBasicMaterial).opacity = 0.6;
              (l.material as THREE.LineBasicMaterial).color.set(getNodeColor(nd));
              const oid = l.userData.from===nd.id ? l.userData.to : l.userData.from;
              conn.add(oid);
              if (nodeMeshes[oid]) {
                (nodeMeshes[oid].material as THREE.MeshPhongMaterial).emissiveIntensity = 0.6;
                nodeMeshes[oid].scale.set(1.2,1.2,1.2);
              }
            }
          });
          Object.keys(nodeMeshes).forEach(id => {
            if (id!==nd.id && !conn.has(id)) {
              (nodeMeshes[id].material as THREE.MeshPhongMaterial).opacity = 0.06;
              if (labelSprites[id]) labelSprites[id].material.opacity = 0.04;
            }
          });
          buildTooltip(nd, conn);
          tip.style.display = "block";
        }
      } else if (S.hoveredNode) { rh(); S.hoveredNode = null; tip.style.display = "none"; }
    }

    const omd = (e: MouseEvent) => { S.isDragging=true; S.prevMouse={x:e.clientX,y:e.clientY}; };
    const omm = (e: MouseEvent) => {
      S.mouse.x = (e.clientX/innerWidth)*2-1; S.mouse.y = -(e.clientY/innerHeight)*2+1;
      if (S.isDragging) {
        S.cameraAngle.theta -= (e.clientX-S.prevMouse.x)*0.005;
        S.cameraAngle.phi = Math.max(-Math.PI/2.5,Math.min(Math.PI/2.5,S.cameraAngle.phi+(e.clientY-S.prevMouse.y)*0.005));
        uc(); S.prevMouse = {x:e.clientX,y:e.clientY};
      }
      if (S.hoveredNode) {
        tip.style.left = Math.min(e.clientX+16,innerWidth-400)+"px";
        tip.style.top = Math.min(e.clientY-10,innerHeight-350)+"px";
      }
    };
    const omu = () => { S.isDragging=false; };
    const ow = (e: WheelEvent) => { S.cameraDistance=Math.max(100,Math.min(800,S.cameraDistance+e.deltaY*0.4)); uc(); };
    const ors = () => { camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); };

    renderer.domElement.addEventListener("mousedown",omd);
    renderer.domElement.addEventListener("mousemove",omm);
    renderer.domElement.addEventListener("mouseup",omu);
    renderer.domElement.addEventListener("wheel",ow);
    window.addEventListener("resize",ors);

    function anim() {
      S.animId = requestAnimationFrame(anim);
      S.time += 0.007;
      if (stateRef.current.autoRotate && !S.isDragging) { S.cameraAngle.theta += 0.0012; uc(); }
      nodes.forEach(n => {
        const m = nodeMeshes[n.id]; if (!m||!m.visible) return;
        const bp = nodePositions[n.id];
        const fa = n.bridge?1.5:n.level===0?1.6:0.9;
        const fs = n.bridge?1:n.level===0?0.5:0.7;
        m.position.y = bp.y + Math.sin(S.time*fs+bp.x*0.04)*fa;
        if (n.bridge) { m.rotation.y = S.time*0.5; m.rotation.x = Math.sin(S.time*0.3)*0.2; }
        const sz = getNodeSize(n, stateRef.current.volumeScaling);
        labelSprites[n.id].position.set(m.position.x, m.position.y+sz+4.5, m.position.z);
      });
      edgeLines.forEach(l => {
        const fm = nodeMeshes[l.userData.from], tm = nodeMeshes[l.userData.to];
        if (fm&&tm&&fm.visible&&tm.visible) {
          const p = l.geometry.attributes.position as THREE.BufferAttribute;
          p.setXYZ(0,fm.position.x,fm.position.y,fm.position.z);
          p.setXYZ(1,tm.position.x,tm.position.y,tm.position.z);
          p.needsUpdate = true;
        }
      });
      nodes.forEach(n => {
        const g = glowMeshes[n.id]; if (!g) return;
        if (n.bridge) (g.material as THREE.MeshBasicMaterial).opacity = 0.07+Math.sin(S.time*2+(n.volume||0)*0.0001)*0.05;
        else if (n.level===0) (g.material as THREE.MeshBasicMaterial).opacity = 0.07+Math.sin(S.time*1.5+(n.volume||0)*0.000001)*0.04;
      });
      ch();
      renderer.render(scene, camera);
    }
    anim();

    return () => {
      cancelAnimationFrame(S.animId);
      renderer.domElement.removeEventListener("mousedown",omd);
      renderer.domElement.removeEventListener("mousemove",omm);
      renderer.domElement.removeEventListener("mouseup",omu);
      renderer.domElement.removeEventListener("wheel",ow);
      window.removeEventListener("resize",ors);
      renderer.dispose(); container.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => { stateRef.current.autoRotate = autoRotate; }, [autoRotate]);
  useEffect(() => {
    stateRef.current.showLabels = showLabels;
    if (sceneDataRef.current) Object.values(sceneDataRef.current.labelSprites).forEach(s => { if (s.parent) s.visible = showLabels; });
  }, [showLabels]);
  useEffect(() => {
    stateRef.current.volumeScaling = volumeScaling;
    if (sceneDataRef.current) nodes.forEach(n => {
      const m = sceneDataRef.current!.nodeMeshes[n.id]; if (!m) return;
      const sz = getNodeSize(n, volumeScaling); m.geometry.dispose();
      m.geometry = n.bridge ? new THREE.OctahedronGeometry(sz,0) : new THREE.SphereGeometry(sz,n.level===0?32:20,n.level===0?32:20);
    });
  }, [volumeScaling]);
  useEffect(() => {
    stateRef.current.bridgeHighlight = bridgeHighlight;
    if (!sceneDataRef.current) return;
    sceneDataRef.current.edgeLines.forEach(l => {
      if (l.userData.isBridgeEdge) (l.material as THREE.LineBasicMaterial).opacity = bridgeHighlight ? l.userData.baseOpacity : 0.06;
    });
    nodes.filter(n=>n.bridge).forEach(n => {
      const m = sceneDataRef.current!.nodeMeshes[n.id]; if (!m) return;
      (m.material as THREE.MeshPhongMaterial).opacity = bridgeHighlight?0.92:0.3;
      (m.material as THREE.MeshPhongMaterial).emissiveIntensity = bridgeHighlight?0.45:0.15;
    });
  }, [bridgeHighlight]);

  function handleFilter(domain: string, visible: boolean) {
    if (!sceneDataRef.current) return;
    const {nodeMeshes:nm, labelSprites:ls, edgeLines:el} = sceneDataRef.current;
    nodes.forEach(n => { if (n.domain===domain) { nm[n.id].visible=visible; ls[n.id].visible=visible&&showLabels; } });
    el.forEach(l => {
      const fn=nodes.find(x=>x.id===l.userData.from), tn=nodes.find(x=>x.id===l.userData.to);
      if (fn&&tn) l.visible = nm[fn.id].visible && nm[tn.id].visible;
    });
  }
  function resetCam() {
    if (!sceneDataRef.current) return;
    const s = sceneDataRef.current;
    s.cameraAngle = {theta:0,phi:Math.PI/7}; s.cameraDistance = 420;
    s.camera.position.x = s.pivot.x+420*Math.cos(Math.PI/7)*Math.sin(0);
    s.camera.position.y = s.pivot.y+420*Math.sin(Math.PI/7);
    s.camera.position.z = s.pivot.z+420*Math.cos(Math.PI/7)*Math.cos(0);
    s.camera.lookAt(s.pivot);
  }

  const sorted = [...nodes].filter(n=>n.volume).sort((a,b)=>(b.volume||0)-(a.volume||0)).slice(0,25);
  const maxV = sorted[0]?.volume||1;

  return (
    <>
      <style jsx global>{`*{margin:0;padding:0;box-sizing:border-box}body{background:#060612;overflow:hidden;font-family:'Segoe UI','Apple SD Gothic Neo',sans-serif}`}</style>
      <div ref={mountRef} style={{position:"fixed",inset:0}} />
      <div ref={tooltipRef} style={{position:"fixed",zIndex:200,pointerEvents:"none",background:"rgba(8,8,30,0.96)",border:"1px solid rgba(100,160,255,0.45)",borderRadius:14,padding:18,maxWidth:380,color:"#dde6ff",display:"none",backdropFilter:"blur(10px)",boxShadow:"0 10px 40px rgba(0,0,0,0.6)"}} />

      {/* Info Panel */}
      <div style={{position:"fixed",top:20,left:20,zIndex:100,background:"rgba(8,8,28,0.94)",border:"1px solid rgba(100,140,255,0.25)",borderRadius:16,padding:22,maxWidth:380,color:"#c8d6f0",backdropFilter:"blur(14px)"}}>
        <h1 style={{fontSize:17,color:"#7eb8ff",marginBottom:6}}>AI 도입 온톨로지 3D 맵</h1>
        <div style={{fontSize:11,color:"#556688",marginBottom:12}}>키워드 볼륨 + 레벨 간 브릿지 키워드 · 2025-2026 기준</div>
        <p style={{fontSize:11.5,lineHeight:1.6,color:"#8899bb"}}>마우스 드래그로 회전 · 스크롤로 확대/축소<br/>노드 호버 시 속성·검색량·콘텐츠 흐름 표시</p>
        <div style={{marginTop:14}}>
          {[{c:"#50ff96",s:"dot",t:"Level 0 — 유입 키워드"},{c:"#ffaa32",s:"diamond",t:"Bridge 0→1 — 관심→이해"},{c:"#ff6b9d",s:"dot",t:"Level 1 — 기초 개념"},{c:"#ff7eb3",s:"diamond",t:"Bridge 1→2 — 이해→적용"},{c:"#ffd93d",s:"dot",t:"Level 2 — 도메인 전략"},{c:"#88ddff",s:"diamond",t:"Bridge 2→3 — 적용→실행"},{c:"#6bcfff",s:"dot",t:"Level 3 — 구체적 실행"}].map((x,i) => (
            <div key={i} style={{display:"flex",alignItems:"center",gap:8,margin:"5px 0",fontSize:11}}>
              <div style={{width:11,height:11,flexShrink:0,background:x.c,borderRadius:x.s==="dot"?"50%":"0",transform:x.s==="diamond"?"rotate(45deg)":"none"}} />
              {x.t}
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={{position:"fixed",top:20,right:20,zIndex:100,background:"rgba(8,8,28,0.94)",border:"1px solid rgba(100,140,255,0.25)",borderRadius:16,padding:18,maxWidth:240,backdropFilter:"blur(14px)",maxHeight:"calc(100vh - 100px)",overflowY:"auto"}}>
        <h3 style={{fontSize:12,color:"#7eb8ff",marginBottom:10}}>도메인 필터</h3>
        {[{d:"manufacturing",l:"제조/생산"},{d:"automation",l:"업무자동화/GenAI"},{d:"strategy",l:"조직/전략"},{d:"cost",l:"비용/ROI"},{d:"data",l:"데이터/기술"},{d:"government",l:"정부지원"}].map(f =>
          <label key={f.d} style={{display:"flex",alignItems:"center",gap:7,margin:"4px 0",fontSize:11,color:"#8899bb",cursor:"pointer"}}>
            <input type="checkbox" defaultChecked style={{accentColor:"#7eb8ff",width:13,height:13}} onChange={e=>handleFilter(f.d,e.target.checked)} />{f.l}
          </label>
        )}
        <div style={{marginTop:10,paddingTop:8,borderTop:"1px solid rgba(100,140,255,0.12)"}}>
          <div style={{fontSize:10,color:"#556688",marginBottom:6,textTransform:"uppercase",letterSpacing:0.5}}>유입 키워드</div>
          {[{d:"traffic_brand",l:"브랜드"},{d:"traffic_concept",l:"일반 개념"},{d:"traffic_tech",l:"기술 용어"}].map(f =>
            <label key={f.d} style={{display:"flex",alignItems:"center",gap:7,margin:"4px 0",fontSize:11,color:"#8899bb",cursor:"pointer"}}>
              <input type="checkbox" defaultChecked style={{accentColor:"#7eb8ff",width:13,height:13}} onChange={e=>handleFilter(f.d,e.target.checked)} />{f.l}
            </label>
          )}
        </div>
        <div style={{marginTop:10,paddingTop:8,borderTop:"1px solid rgba(100,140,255,0.12)"}}>
          <div style={{fontSize:10,color:"#556688",marginBottom:6,textTransform:"uppercase",letterSpacing:0.5}}>브릿지 키워드</div>
          {[{d:"bridge_0_1",l:"Bridge 0→1"},{d:"bridge_1_2",l:"Bridge 1→2"},{d:"bridge_2_3",l:"Bridge 2→3"}].map(f =>
            <label key={f.d} style={{display:"flex",alignItems:"center",gap:7,margin:"4px 0",fontSize:11,color:"#8899bb",cursor:"pointer"}}>
              <input type="checkbox" defaultChecked style={{accentColor:"#7eb8ff",width:13,height:13}} onChange={e=>handleFilter(f.d,e.target.checked)} />{f.l}
            </label>
          )}
        </div>
      </div>

      {/* Volume Panel */}
      <div style={{position:"fixed",bottom:80,right:20,zIndex:100,background:"rgba(8,8,28,0.94)",border:"1px solid rgba(100,140,255,0.25)",borderRadius:16,padding:18,maxWidth:270,backdropFilter:"blur(14px)",maxHeight:380,overflowY:"auto"}}>
        <h3 style={{fontSize:12,color:"#50ff96",marginBottom:10}}>검색량 Top 25 (월간 추정)</h3>
        {sorted.map(n => {
          const pct = ((n.volume||0)/maxV)*100;
          const col = "#"+new THREE.Color(getNodeColor(n)).getHexString();
          const vs = (n.volume||0)>=1000000 ? ((n.volume||0)/10000).toLocaleString()+"만" : (n.volume||0)>=10000 ? ((n.volume||0)/10000).toFixed(1)+"만" : (n.volume||0).toLocaleString();
          return (
            <div key={n.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"4px 0",fontSize:10.5}}>
              <span style={{color:col,maxWidth:90,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{n.bridge?"\u25C6 ":""}{n.label.substring(0,12)}</span>
              <div style={{width:70,height:6,background:"rgba(255,255,255,0.06)",borderRadius:3,margin:"0 6px",flexShrink:0}}>
                <div style={{height:"100%",borderRadius:3,width:`${pct}%`,background:col}} />
              </div>
              <span style={{color:"#556688",minWidth:55,textAlign:"right",fontSize:10}}>{vs}/월</span>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div style={{position:"fixed",bottom:20,left:"50%",transform:"translateX(-50%)",zIndex:100,display:"flex",gap:8,flexWrap:"wrap",justifyContent:"center"}}>
        {[{l:"자동 회전",a:autoRotate,f:()=>setAutoRotate(v=>!v)},{l:"카메라 리셋",a:false,f:resetCam},{l:"라벨 표시",a:showLabels,f:()=>setShowLabels(v=>!v)},{l:"볼륨 크기",a:volumeScaling,f:()=>setVolumeScaling(v=>!v)},{l:"브릿지 강조",a:bridgeHighlight,f:()=>setBridgeHighlight(v=>!v)}].map(b => (
          <button key={b.l} onClick={b.f} style={{background:b.a?"rgba(50,50,110,0.92)":"rgba(16,16,44,0.92)",border:`1px solid ${b.a?"#7eb8ff":"rgba(100,140,255,0.25)"}`,color:b.a?"#7eb8ff":"#7788aa",padding:"8px 16px",borderRadius:8,cursor:"pointer",fontSize:11.5}}>{b.l}</button>
        ))}
      </div>
    </>
  );
}
