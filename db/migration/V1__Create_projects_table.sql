-- 创建项目流程表
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL COMMENT '项目名称',
    type ENUM('customer', 'supplier') NOT NULL COMMENT '项目类型：客户或供应商',
    stage INT NOT NULL DEFAULT 0 COMMENT '当前项目流程进度，init为0',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
);
